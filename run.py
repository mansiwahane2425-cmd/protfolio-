import http.server
import socketserver
import webbrowser
import threading
import sys

PORT = 8000
DIRECTORY = "."

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

def open_browser():
    try:
        webbrowser.open(f"http://localhost:{PORT}")
    except Exception as e:
        print(f"Could not open browser automatically: {e}")

def main():
    print(f"Starting server in current directory...")
    # Run browser opener in a separate thread so it doesn't block server startup
    threading.Timer(1.0, open_browser).start()

    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        print(f"Server successfully hosted at: http://localhost:{PORT}/")
        print("Press Ctrl+C to stop the server.")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped. Goodbye!")
            sys.exit(0)

if __name__ == "__main__":
    main()
