port = an interface (a TypeScript contract) that says “these are the methods the UI can call.”


adapter = a class that implements that interface. It knows how to get data (mock now, HTTP/socket later).