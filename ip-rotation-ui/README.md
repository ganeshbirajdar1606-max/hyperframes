# IP rotation UI demo

A standalone, UI-only prototype for a once-per-minute IP rotation dashboard.
It does not connect to a VPN, change network settings, make requests to find
your public IP, or change your real IP address. All displayed addresses are
documentation-only examples.

Run it locally with:

```bash
python3 -m http.server 4173 --directory ip-rotation-ui
```

Then open http://localhost:4173. The controls only simulate rotation in the
page. A real integration would require a VPN provider's supported API or
official control interface.
