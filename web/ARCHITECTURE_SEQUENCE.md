# Sequence diagrams

## Login flow

```mermaid
sequenceDiagram
    participant U as User
    participant C as Client (React)
    participant SS as sessionStorage

    U->>C: submit login form
    C->>C: check localStorage.users for email
    alt user exists
      C->>SS: set auth_user (session)
      C-->>U: navigate to /dashboard
    else user not found
      C-->>U: show error
    end
```

## AI call flow

```mermaid
sequenceDiagram
    participant C as Client (AIHelper)
    participant P as Proxy Server
    participant A as AI Provider (Google Gemini)

    C->>P: POST /api/ai { prompt, expenses }
    P->>A: POST to provider with server-side API key
    A-->>P: response
    P-->>C: response
```
