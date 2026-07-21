import psycopg2
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from Sastrawi.Stemmer.StemmerFactory import StemmerFactory
from rapidfuzz import process, fuzz

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

factory = StemmerFactory()
stemmer = factory.create_stemmer()

KEYWORD_CONFIG = {
    "Status Pesanan": ["status", "proses"],
    "Keterlambatan": ["lama", "lambat", "belum", "datang"],
    "Kendala Pembayaran": ["bayar", "transfer"],
    "Kesalahan Ukuran": ["ukur", "size"],
    "Kesalahan Topping": ["top", "kurang"],
    "Kesalahan Pesanan": ["salah", "tidak", "sesuai"]
}

class ChatRequest(BaseModel):
    message: str
    id_order: str
    nama: str     
    no_hp: str
    lokasi_store: str

# HANYA SATU FUNGSI INI YANG DIPAKAI
def save_complaint_to_db(order_id, category, message, nama, hp, lokasi):
    try:
        conn = psycopg2.connect(dbname="coffeeEase", user="salsa", password="12345", host="localhost", port="5432")
        cur = conn.cursor()
        query = "INSERT INTO complaints (order_id, category, message, nama_pelanggan, no_hp, lokasi_store) VALUES (%s, %s, %s, %s, %s, %s)"
        cur.execute(query, (order_id, category, message, nama, hp, lokasi))
        conn.commit()
        cur.close()
        conn.close()
        return True
    except Exception as e:
        print(f"Error Database: {e}")
        return False
    
@app.post("/api/chatbot")
async def chat_endpoint(data: ChatRequest):
    text = stemmer.stem(data.message.lower())
    tokens = text.split()

    print(f"Data diterima: ID={data.id_order}, Lokasi={data.lokasi_store}")
    
    intent = "Default"
    for category, keywords in KEYWORD_CONFIG.items():
        for token in tokens:
            if process.extractOne(token, keywords, scorer=fuzz.WRatio, score_cutoff=80):
                intent = category
                break
    
    if intent in ["Status Pesanan", "Keterlambatan"]:
        response = f"Kami sedang memeriksa {intent}. Mohon tunggu sebentar."
    elif intent != "Default":
        # Panggil dengan 5 parameter sesuai fungsi di atas
        success = save_complaint_to_db(data.id_order, intent, data.message, data.nama, data.no_hp, data.lokasi_store)
        if success:
            response = f"Komplain Anda mengenai {intent} telah diteruskan ke Admin Store."
        else:
            response = "Terjadi kendala teknis saat memproses komplain Anda."
    else:
        response = "Maaf, pesan Anda tidak dikenali. Bisa diperjelas?"
        
    return {"intent": intent, "msg": response}

@app.get("/api/complaints")
async def get_complaints():
    try:
        conn = psycopg2.connect(dbname="coffeeEase", user="salsa", password="12345", host="localhost", port="5432")
        cur = conn.cursor()
        
        # 1. TAMBAHKAN 'lokasi_store' DI SINI
        cur.execute("SELECT order_id, category, message, status, nama_pelanggan, no_hp, lokasi_store FROM complaints ORDER BY id DESC")
        rows = cur.fetchall()
        cur.close()
        conn.close()
        
        # 2. TAMBAHKAN 'lokasi_store' DI MAPPING DI BAWAH
        complaints = [
            {
                "order_id": r[0], 
                "category": r[1], 
                "message": r[2], 
                "status": r[3], 
                "nama": r[4], 
                "hp": r[5],
                "lokasi_store": r[6] # Pastikan indeksnya sesuai dengan urutan SELECT
            } 
            for r in rows
        ]
        return complaints
    except Exception as e:
        print(f"Error fetching: {e}")
        return []
    
    # Tambahkan ini di main.py (di bawah fungsi get_complaints)
@app.put("/api/complaints/{order_id}")
async def update_complaint_status(order_id: str):
    try:
        conn = psycopg2.connect(dbname="coffeeEase", user="salsa", password="12345", host="localhost", port="5432")
        cur = conn.cursor()
        # Mengubah status menjadi 'PROCESSED' untuk order_id tertentu
        query = "UPDATE complaints SET status = 'PROCESSED' WHERE order_id = %s"
        cur.execute(query, (order_id,))
        conn.commit()
        cur.close()
        conn.close()
        return {"msg": "Status berhasil diupdate"}
    except Exception as e:
        print(f"Error updating: {e}")
        return {"msg": "Gagal update status"}, 500
    
    # Model untuk login
class LoginRequest(BaseModel):
    hp: str
    pin: str

@app.post("/api/login")
async def login_user(data: LoginRequest):
    try:
        conn = psycopg2.connect(dbname="coffeeEase", user="salsa", password="12345", host="localhost", port="5432")
        cur = conn.cursor()
        
        # Validasi user ke database
        query = "SELECT nama FROM users WHERE hp = %s AND pin = %s"
        cur.execute(query, (data.hp, data.pin))
        user = cur.fetchone()
        
        cur.close()
        conn.close()
        
        if user:
            return {"status": "success", "nama": user[0]}
        else:
            return {"status": "error", "msg": "Nomor HP atau PIN salah"}
    except Exception as e:
        print(f"Error Login: {e}")
        return {"status": "error", "msg": "Server error"}

@app.post("/api/register")
async def register_user(data: dict):
    # data berisi {nama, hp, pin}
    try:
        conn = psycopg2.connect(dbname="coffeeEase", user="salsa", password="12345", host="localhost", port="5432")
        cur = conn.cursor()
        query = "INSERT INTO users (nama, hp, pin) VALUES (%s, %s, %s)"
        cur.execute(query, (data['nama'], data['hp'], data['pin']))
        conn.commit()
        cur.close()
        conn.close()
        return {"status": "success"}
    except Exception as e:
        return {"status": "error", "msg": str(e)}
    
