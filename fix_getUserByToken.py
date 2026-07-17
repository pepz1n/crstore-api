import os

filepath = "src/utils/getUserByToken.js"

with open(filepath, 'r') as f:
    content = f.read()

# Make sure we didn't break functionality
if "const decodedToken = jwt.verify" not in content and "let decodedToken" in content:
    print("getUserByToken.js looks good")
