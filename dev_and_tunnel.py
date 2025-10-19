# dev_and_tunnel.py
import time, subprocess
from pyngrok import ngrok

PORT = 5173
NPM = r"C:\Program Files\nodejs\npm.cmd"  # change if needed

# Start Vite dev server
vite = subprocess.Popen([NPM, "run", "dev", "--", "--host"], shell=False)

# Give Vite a moment to boot
time.sleep(2)

# Start an HTTPS tunnel (auth comes from ngrok's config at %LOCALAPPDATA%\ngrok\ngrok.yml)
tunnel = ngrok.connect(addr=PORT, proto="http", bind_tls=True)
print(f"✅ Public URL: {tunnel.public_url}")
print("Press Ctrl+C to stop both Vite and ngrok.")

try:
    while True:
        time.sleep(3600)
except KeyboardInterrupt:
    pass
finally:
    ngrok.disconnect(tunnel.public_url)
    ngrok.kill()
    vite.terminate()
