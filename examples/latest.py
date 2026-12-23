import sys


def latest(items):
    best, seen = {}, {}
    for item in items:
        ticket, raw, status = item.split(":")
        version = int(raw)
        key = (ticket, version)
        if key in seen and seen[key] != status:
            return ["CONFLICT"]
        seen[key] = status
        if ticket not in best or version > best[ticket][0]:
            best[ticket] = (version, status)
    return [f"{t}:{v}:{s}" for t, (v, s) in best.items()]


for line in latest(sys.argv[1:]):
    print(line)
