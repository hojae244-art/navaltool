"""One way to call apis.data.go.kr for the scheduled refreshes.

Some GitHub machines cannot reach data.go.kr at all, while another machine started minutes later can. Waiting
longer on such a machine never helps, so when no connection opens this module stops trying (DOWN = True): every
later call fails at once, the job keeps the last good data, and the workflow starts again on another machine.
When the server answers but one of its services keeps failing, only that service is skipped.
Uses only the Python standard library."""
import http.client
import os
import socket
import time
import urllib.error
import urllib.parse
import urllib.request

DOWN = False
MAX_FAILED_CALLS = 3        # calls in a row to one service that failed on every try
MAX_SECONDS = 40 * 60       # whole run; a normal full run of the sea data takes about 15 minutes
CONNECT_SECONDS = 10
_failed = {}                # service address -> failed calls in a row
_checked = set()
_start = time.monotonic()


class Unreachable(RuntimeError):
    pass


def _stop(why):
    global DOWN
    if not DOWN:
        print("data.go.kr: stopping,", why, flush=True)
    DOWN = True
    raise Unreachable(why)


def _check(host, port):
    """Open a plain connection before the first request, so an unreachable server costs seconds, not minutes."""
    for i in range(3):
        try:
            socket.create_connection((host, port), timeout=CONNECT_SECONDS).close()
            _checked.add((host, port))
            return
        except OSError as e:
            last = e
            time.sleep(i)
    _stop(f"no connection to {host}: {last}")


def fetch(url, params, agent, tries=3, timeout=40):
    """Return the response body as bytes. Raises Unreachable once the server is considered down."""
    if DOWN:
        raise Unreachable("skipped, data.go.kr is not reachable from this machine")
    if _failed.get(url, 0) >= MAX_FAILED_CALLS:
        raise Unreachable("skipped, this service keeps failing: " + url.rsplit("/", 1)[-1])
    if time.monotonic() - _start > MAX_SECONDS:
        _stop("the run is taking too long")
    u = urllib.parse.urlsplit(url)
    where = (u.hostname, u.port or (443 if u.scheme == "https" else 80))
    if where not in _checked:
        _check(*where)
    req = urllib.request.Request(f"{url}?{urllib.parse.urlencode(params)}", headers={"User-Agent": agent})
    for i in range(tries):
        try:
            with urllib.request.urlopen(req, timeout=timeout) as r:
                body = r.read()
            _failed[url] = 0
            return body
        except urllib.error.HTTPError as e:
            if e.code < 500:  # the server answered (bad key, rate limit): not a connection problem
                _failed[url] = 0
                raise
            err = e
        except (OSError, http.client.HTTPException) as e:  # timeout, refused, dropped connection
            err = e
        if i < tries - 1:
            time.sleep(2 + i * 3)
    _failed[url] = _failed.get(url, 0) + 1
    _check(*where)  # did the connection itself go away?
    raise err


def report():
    """Tell the workflow whether to try again on another machine (step output "retry")."""
    retry = DOWN or any(_failed.values())
    out = os.environ.get("GITHUB_OUTPUT")
    if out:
        with open(out, "a", encoding="utf-8") as f:
            f.write(f"retry={'true' if retry else 'false'}\n")
    if retry:
        print("::warning::data.go.kr did not answer everything on this machine; the last good data is kept")
