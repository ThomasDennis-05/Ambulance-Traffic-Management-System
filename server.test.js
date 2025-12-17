const request = require("supertest");
const mongoose = require("mongoose");
const app = require("./server");

beforeAll(async () => {
  await mongoose.connect("mongodb+srv://tom:welcome123@cluster68.xfydh.mongodb.net/?retryWrites=true&w=majority&appName=Cluster68", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe("Ambulance-TMS API Tests", () => {
  it("GET /hospitals should return hospitals", async () => {
    const response = await request(app).get("/hospitals");
    expect(response.statusCode).toBe(200);
  });

  it("POST /hospitals should create a hospital", async () => {
    const testHospital = { name: " Hospital 3", location: "uptown", contact: "1234567890", password: "secure123" };
    const response = await request(app).post("/hospitals").send(testHospital);
    expect(response.statusCode).toBe(201);
  });

  it("POST /login should authenticate hospital", async () => {
    const loginResponse = await request(app).post("/login").send({ hospitalName: "City Hospital", password: "secure123" });
    expect(loginResponse.statusCode).toBe(200);
  });

  it("GET /ambulances should return a list of ambulances", async () => {
    const response = await request(app).get("/ambulances");
    expect(response.statusCode).toBe(200);
  });
});
