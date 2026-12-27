# StackFlow

A developer Q&A community to ask questions, share answers, comment, vote, and build reputation.

## Project details

### Tech stack

- Next.js 16 App Router, React 19, Tailwind CSS 4
- Appwrite (client and server SDKs), Zustand
- React Markdown Editor, Motion, Tabler Icons, Magic UI components

### Appwrite data

Database: `main-stackflow` (TablesDB)

| Table | Main fields |
| --- | --- |
| `questions` | title, content, authorId, tags, attachmentId |
| `answers` | content, questionId, authorId |
| `comments` | content, type (`question` or `answer`), typeId, authorId |
| `votes` | type, typeId, voteStatus, votedById |

Appwrite Users stores account details and reputation in user preferences. Question images are stored in the `question-attachment` Storage bucket.

### Appwrite features used

- Email/password accounts, sessions, persisted client auth state, and JWT creation
- TablesDB CRUD, table permissions, search/filter queries, sorting, and pagination
- Storage file upload, replacement, deletion, and image viewing
- User preferences to track reputation; avatars for profile initials

### User flow

Register or log in → browse, search, or filter questions → ask with Markdown, tags, and an image (required when creating) → answer and comment → upvote or downvote posts. Contributions and votes update author reputation, shown on profile pages.

### Routes and API

- `/`, `/about`, `/privacy-policy`, `/terms-of-service`
- `/login`, `/register`
- `/questions` (search, tag filter, pagination), `/questions/ask`
- `/questions/[quesId]/[quesName]` and `/questions/[quesId]/[quesName]/edit`
- `/users/[userId]/[userSlug]` with `/questions`, `/answers`, `/votes`, and `/edit` subroutes
- `POST` and `DELETE /api/answer` create and delete answers; `POST /api/vote` toggles a vote. Questions, comments, and attachments use Appwrite SDKs directly.

### Screenshots

| Home | Questions | Sign in |
| --- | --- | --- |
| <img src="./docs/screenshots/home.png" width="360" alt="StackFlow home page"> | <img src="./docs/screenshots/questions.png" width="360" alt="Questions list"> | <img src="./docs/screenshots/login.png" width="360" alt="Sign-in page"> |

| Profile | Ask a question |
| --- | --- |
| <img src="./docs/screenshots/profile.png" width="360" alt="Profile summary"> | <img src="./docs/screenshots/askQuestion.png" width="360" alt="Ask a public question form"> |

## Clone and run

1. Install dependencies: `npm install`
2. Create `.env` with the Appwrite endpoint and project ID for client and server, plus the server API key. Variable names are in `src/models/client/config.js` and `src/models/server/config.js`.
3. Start the app: `npm run dev`, then open [http://localhost:3000](http://localhost:3000).

Run `npm run lint` to check the code.
