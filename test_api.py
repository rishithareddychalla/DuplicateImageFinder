import requests

url = "http://localhost:8000/api/process"
files = [
    ('files', ('test1.jpg', open('backend/models.py', 'rb'), 'image/jpeg')),
    ('files', ('test2.jpg', open('backend/main.py', 'rb'), 'image/jpeg'))
]
data = {
    'duplicate_threshold': 95.0,
    'near_duplicate_threshold': 85.0
}

try:
    response = requests.post(url, files=files, data=data)
    print("Status:", response.status_code)
    print(response.json())
except Exception as e:
    print("Error:", e)
