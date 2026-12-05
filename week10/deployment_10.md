# Week 10 — SportSync Deployment Diagram

## The diagram

```mermaid
flowchart LR
  phone["Phone: SportSync<br/>(Expo / React Native)"] -->|HTTPS, JSON| server["Server: FastAPI<br/>(Render)"]
  server -->|Python read/write| db[("Data storage: In-memory<br/>Python lists and dictionaries")]
  server <-->|HTTPS, JSON| llm["LLM API: Google Gemini"]
  server -->|HTTPS, JSON| mail["E-mail service: Mailjet"]
  mail -->|OTP e-mail| phone
  store["Apple App Store Connect / TestFlight"] -.->|App installation| phone
```

## The nodes

| Node | What runs there |
|---|---|
| Phone | The SportSync mobile application runs on the user's phone using Expo and React Native. |
| Server | The FastAPI backend runs on Render and handles authentication, sports agendas, events and chatbot requests. |
| Data storage | Events, chatbot reports and daily message counters are stored in Python lists and dictionaries in server memory. |
| LLM API | Google Gemini generates answers to users' sports-related questions. |
| E-mail service | Mailjet delivers authentication codes to users through e-mail. |
| Store | Apple App Store Connect and TestFlight distribute the iOS application to testers. |

## The key of the LLM API

The Gemini API key is stored in the LLM_API_KEY environment variable on the Render server and is accessed by the FastAPI backend. It is not included in the mobile application or committed to GitHub.

## Current storage limitation

The application currently uses in-memory data storage instead of a persistent database. Events, chatbot reports and daily message counters may be lost when the server restarts.