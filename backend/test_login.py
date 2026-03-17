import urllib.request
import json

url = "http://127.0.0.1:5000/api/login"
data = {
    "email": "rambo@gmail.com",
    "password": "rambo123"
}
json_data = json.dumps(data).encode('utf-8')

req = urllib.request.Request(url, data=json_data, method='POST')
req.add_header('Content-Type', 'application/json')

try:
    with urllib.request.urlopen(req) as response:
        status = response.getcode()
        body = response.read().decode('utf-8')
        print(f"Status Code: {status}")
        print(f"Response Body: {body}")
except urllib.error.HTTPError as e:
    print(f"HTTP Error: {e.code}")
    print(f"Response Body: {e.read().decode('utf-8')}")
except Exception as e:
    print(f"Error: {e}")
