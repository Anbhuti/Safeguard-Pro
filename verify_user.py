import sqlite3
conn = sqlite3.connect('backend/safeguard.db')
cursor = conn.cursor()
cursor.execute("UPDATE users SET verified=1 WHERE email='test@example.com'")
conn.commit()
conn.close()
print("Updated test@example.com to verified=True")
