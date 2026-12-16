import express from "express";
import "dotenv/config";
import { z } from "zod";
import crypto from "crypto";

import {
  ApiError,
  Client,
  Environment,
  LogLevel,
  OrdersController,
} from "@paypal/paypal-server-sdk";

const app = express();
app.use(express.json());

const {
  PAYPAL_CLIENT_ID,
  PAYPAL_CLIENT_SECRET,
  PORT = 8080,
  NODE_ENV = "development",
} = process.env;

if (!PAYPAL_CLIENT_ID || !PAYPAL_CLIENT_SECRET) {
  throw new Error("Missing PAYPAL_CLIENT_ID or PAYPAL_CLIENT_SECRET");
}

const env = NODE_ENV === "production" ? Environment.Live : Environment.Sandbox;

const client = new Client({
  clientCredentialsAuthCredentials: {
    oAuthClientId: PAYPAL_CLIENT_ID,
    oAuthClientSecret: PAYPAL_CLIENT_SECRET,
  },
  timeout: 30_000,
  environment: env,
  logging: {
    logLevel: NODE_ENV === "production" ? LogLevel.Warn : LogLevel.Info,
    logRequest: { logBody: NODE_ENV !== "production" },
    logResponse: { logHeaders: NODE_ENV !== "production" },
  },
});

const ordersController = new OrdersController(client);

// --- Validation ---
const CreateOrderSchema = z.object({
  courseId: z.string().min(1),
});

async function getCoursePrice(courseId) {
  // TODO: fetch from DB (Django or your own DB)
  // IMPORTANT: never trust FE price
  // return { currencyCode: "USD", value: "49.99", name: "Python 101" }
  return { currencyCode: "USD", value: "100.00", name: "Course" };
}

function idempotencyKey(req) {
  // Use client-provided key if you have it, else generate one
  return req.headers["x-idempotency-key"]?.toString() || crypto.randomUUID();
}

async function createOrder({ courseId }, req) {
  const course = await getCoursePrice(courseId);

  const collect = {
    body: {
      intent: "CAPTURE",
      purchaseUnits: [
        {
          amount: {
            currencyCode: course.currencyCode,
            value: course.value,
          },
          description: `Course purchase: ${course.name}`,
        },
      ],
    },
    prefer: "return=minimal",
    // PayPal idempotency
    headers: {
      "PayPal-Request-Id": idempotencyKey(req),
    },
  };

  const { body, ...httpResponse } = await ordersController.createOrder(collect);
  return { jsonResponse: JSON.parse(body), httpStatusCode: httpResponse.statusCode };
}

app.post("/api/orders", async (req, res) => {
  try {
    const parsed = CreateOrderSchema.parse(req.body);
    const { jsonResponse, httpStatusCode } = await createOrder(parsed, req);
    res.status(httpStatusCode).json(jsonResponse);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Create order failed:", message);
    res.status(400).json({ error: message });
  }
});

async function captureOrder(orderID, req) {
  const collect = {
    id: orderID,
    prefer: "return=minimal",
    headers: {
      "PayPal-Request-Id": idempotencyKey(req),
    },
  };

  const { body, ...httpResponse } = await ordersController.captureOrder(collect);
  return { jsonResponse: JSON.parse(body), httpStatusCode: httpResponse.statusCode };
}

app.post("/api/orders/:orderID/capture", async (req, res) => {
  try {
    const { orderID } = req.params;
    if (!orderID) return res.status(400).json({ error: "Missing orderID" });

    const { jsonResponse, httpStatusCode } = await captureOrder(orderID, req);

    // TODO: verify capture result and persist:
    // - set Enrollment.is_paid=True
    // - save transaction_id (capture/order id)
    // - log minimal info

    res.status(httpStatusCode).json(jsonResponse);
  } catch (error) {
    const message = error instanceof ApiError ? error.message : (error instanceof Error ? error.message : "Unknown error");
    console.error("Capture order failed:", message);
    res.status(500).json({ error: "Failed to capture order." });
  }
});

app.listen(PORT, () => {
  console.log(`Node server listening at http://localhost:${PORT}/ (${NODE_ENV})`);
});
