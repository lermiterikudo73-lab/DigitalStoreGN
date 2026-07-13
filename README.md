import secrets
import hashlib
import hmac
from dataclasses import dataclass

@dataclass
class ApiKeyRecord:
    key_id: str
    secret_hash: str

class ApiKeyManager:
    def __init__(self):
        self._store = {}

    def create_key(self):
        key_id = secrets.token_urlsafe(8)
        secret = secrets.token_urlsafe(32)
        full_key = f"sk_{key_id}_{secret}"
        secret_hash = hashlib.sha256(full_key.encode()).hexdigest()
        self._store[key_id] = ApiKeyRecord(key_id=key_id, secret_hash=secret_hash)
        return full_key

    def verify_key(self, full_key):
        parts = full_key.split("_", 2)
        if len(parts) < 3 or parts[0] != "sk":
            return False

        key_id = parts[1]
        record = self._store.get(key_id)
        if not record:
            return False

        candidate_hash = hashlib.sha256(full_key.encode()).hexdigest()
        return hmac.compare_digest(candidate_hash, record.secret_hash)


if __name__ == "__main__":
    manager = ApiKeyManager()

    api_key = manager.create_key()
    print("Clé générée :", api_key)

    print("Clé valide :", manager.verify_key(api_key))
    print("Clé inval<img width="532" height="640" alt="2852" src="https://github.com/user-attachments/assets/ffd16382-083c-43c0-a729-1e3f81d0bdad" />
<img width="532" height="640" alt="2851" src="https://github.com/user-attachments/assets/65bc3670-ed25-4abd-9dfb-308ba30ab8a9" />
ide :", manager.verify_key(api_key + "x"))
