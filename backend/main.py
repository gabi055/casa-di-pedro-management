from fastapi import FastAPI

app = FastAPI(title="Casa Di Pedro API")

@app.get("/api/salud")

def salud():
    return {"estado": "Ok", "negocio": "Casa Di Pedro"}


