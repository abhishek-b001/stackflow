# StackFlow

A developer Q&A community to ask questions, share answers, comment, vote, and build reputation.

## Project details

### Tech stack

- Frontend/Full: Next.js 16, React 19, Tailwind CSS
- Backend: Appwrite SDK @latest 30.1.0
- State Management Lib: Zustand
- Utils: React Markdown Editor, Motion, Tabler Icons, Magic UI components

### Appwrite data

Database: `main-stackflow` (TablesDB)

| TableId | ColumnId |
| --- | --- |
| `questions` | title, content, authorId, tags, attachmentId |
| `answers` | content, questionId, authorId |
| `comments` | content, type (`question` or `answer`), typeId, authorId |
| `votes` | type, typeId, voteStatus, votedById |

#### Additional: 
- Users: Appwrite Users stores account details and reputation in "user preferences". 
- Storage: Question images are stored in the `question-attachment` Storage bucket.

### Appwrite features used

- Email/password accounts, sessions, persisted client auth state, and JWT creation
- TablesDB CRUD, table permissions, search/filter queries, sorting, and pagination
- Storage file upload, replacement, deletion, and image viewing
- User preferences to track reputation; avatars for profile initials

### User flow
```mermaid
flowchart TD
    A(["Visitor"]) --> B["Register / Log in"]
    B --> C["Browse, search or filter questions"]

    C --> D["Ask a question<br/>Markdown, tags, image (required)"]
    C --> E["Answer and comment"]
    C --> F["Upvote / Downvote posts"]

    D --> G[("Author reputation")]
    E --> G
    F --> G
    G --> H(["Shown on profile page"])

    classDef start fill:#4f46e5,stroke:#3730a3,color:#fff
    classDef action fill:#e0e7ff,stroke:#6366f1,color:#1e1b4b
    classDef reward fill:#fef3c7,stroke:#d97706,color:#451a03

    class A,B start
    class C,D,E,F action
    class G,H reward
```

### Routes and API

- Home: `/`
- Authentication: `/login`, `/register`
- Question Features:
- - `/questions`, `/questions/ask`, `/questions/[quesId]/[quesName]` and `/questions/[quesId]/[quesName]/edit`
- Profile:
- - `/users/[userId]/[userSlug]` with `/questions`, `/answers`, `/votes` subroutes
- API:
- - `POST` and `DELETE /api/answer` create and delete answers
  - `POST /api/vote` toggles a vote.

### Screenshots

| Home | Questions | Sign in |
| --- | --- | --- |
| <img src="./docs/screenshots/home.png" width="360" alt="StackFlow home page"> | <img src="./docs/screenshots/questions.png" width="360" alt="Questions list"> | <img src="./docs/screenshots/login.png" width="360" alt="Sign-in page"> |

| Profile | Ask a question |
| --- | --- |
| <img src="./docs/screenshots/profile.png" width="360" alt="Profile summary"> | <img src="./docs/screenshots/askQuestion.png" width="360" alt="Ask a public question form"> |

## Clone and run

1. Install dependencies: `npm install`
2. Prerequisite: Appwrite account should be present. To get the variable values, mandatory.
3. Create `.env` with the Appwrite endpoint and project ID for client and server, plus the server API key. (I have given .env.sample)
4. Variable names are in `src/models/client/config.js` and `src/models/server/config.js`.
5. Start the app: `npm run dev`, then open [http://localhost:3000](http://localhost:3000).

Run `npm run lint` to check the code.
