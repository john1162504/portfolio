export const projectDetails = {
    "green-thumb": {
        title: "Green Thumb",
        overview:
            "A full-stack web application developed as part of SENG302 at the University of Canterbury, in a team of eight using Scrum. Green Thumb is a job marketplace connecting users with contractors — homeowners post service requests and contractors browse and apply for jobs. The system integrates external APIs for geocoding and content moderation, with fallback mechanisms to maintain reliability when those services are unavailable.",
        contribution: `Contributed as a full-stack developer across backend and frontend in a collaborative Agile team. Took ownership of features involving API integration, domain modelling, and system reliability.
        
Key contributions included:
- Designing and implementing an address autocomplete feature with reusable rate limiting logic
- Extending the base user entity into Contractor and User roles to support marketplace functionality
- Building a fallback retry mechanism for content moderation to ensure profane content does not bypass validation`,
        technical: [
            "Backend: Java Spring Boot with RESTful APIs",
            "Frontend: Thymeleaf templates with JavaScript enhancements",
            "Database: MariaDB (production) and MySQL (development)",
            "CI/CD pipeline using GitLab",
            "Code quality analysis using SonarQube",
            "Integration with Azure Content Moderation and Geoapify Geocoding APIs",
            "Behaviour-driven testing with Cucumber and integration tests with JUnit",
        ],
        challenges: [
            "Designed a fallback system to handle external API failures and keep content moderation reliable",
            "Implemented per-IP rate limiting to prevent API overuse while maintaining responsiveness",
            "Structured a scalable domain model with JPA inheritance to support multiple user roles",
            "Coordinated feature development across a shared codebase in a team of eight",
        ],
        architecture: [],
        architectureLayers: [
            {
                title: "Client",
                items: [
                    "Thymeleaf UI",
                    "JavaScript (autocomplete, validation)",
                ],
            },
            {
                title: "Backend",
                items: ["Spring Boot", "REST APIs", "Business logic"],
            },
            {
                title: "External Services",
                items: [
                    "Azure Content Moderation API",
                    "Geoapify Geocoding API",
                ],
            },
            {
                title: "Data Layer",
                items: ["MariaDB (prod)", "MySQL (dev)"],
            },
            {
                title: "DevOps",
                items: ["GitLab CI/CD", "SonarQube"],
            },
        ],
        decisions: [
            "Extended a base AbstractUser entity into specialised Contractor and User roles using JPA single-table inheritance",
            "Implemented reusable rate limiting via Spring AOP and a custom @RateLimiter annotation",
            "Designed a scheduled retry system for content moderation when the external API is unavailable or rate-limited",
            "Separated production and development databases (MariaDB vs MySQL) for environment consistency",
        ],
        highlights: [
            "Built address autocomplete with debounced input and reusable AOP rate limiting",
            "Designed a role-based domain model supporting contractors and service request posters",
            "Implemented a retry-based fallback system for content moderation",
            "Worked in an Agile Scrum environment with CI/CD and code quality tooling",
        ],
        examples: [
            {
                title: "Reusable API Rate Limiting with AOP",
                description:
                    "Implemented a reusable rate limiting mechanism using Spring AOP. Methods annotated with @RateLimiter are intercepted and throttled per client IP, with automatic cleanup of stale request timestamps.",
                code: `@Before("@annotation(nz.ac.canterbury.seng302.gardenersgrove.utility.RateLimiter)")
public void rateLimit() throws RateLimitException {
    String key = requestAttributes.getRequest().getRemoteAddr();
    long currentTime = System.currentTimeMillis();

    if (requestCounts.containsKey(key)) {
        Long lastRequestTime = requestCounts.get(key).getLast();
        if (currentTime - lastRequestTime <= rateDuration) {
            throw new RateLimitException("Request too frequent. Please wait a second");
        }
    }

    requestCounts.putIfAbsent(key, new ArrayList<>());
    requestCounts.get(key).add(currentTime);
}`,
            },
            {
                title: "Fallback Retry Mechanism for API Reliability",
                description:
                    "Ensures content moderation remains reliable when the Azure API fails. Unverified tags are retried on a schedule rather than being lost or bypassed.",
                code: `@Scheduled(fixedRate = 25105)
@Transactional
public void moderateWaitlistItem() {
    Optional<Tag> tagToCheck = tagRepository.getUnverifiedTag();
    if (tagToCheck.isEmpty()) return;

    Tag tag = tagToCheck.get();
    boolean moderated = true;

    try {
        boolean valid = profanityFilterService.verifyTag(tag.getContent());
        if (valid) {
            tag.setVerified(true);
            tagRepository.save(tag);
        } else {
            gardenService.deleteAttachedTag(tag);
        }
    } catch (Exception e) {
        moderated = false; // retry later
    }

    if (!moderated) return;
}`,
            },
            {
                title: "Debounced Address Autocomplete",
                description:
                    "Reduces unnecessary Geoapify API calls by debouncing user input, sending requests only after typing stabilises.",
                code: `function debounce(func, delay) {
    let timerId;
    return function(...args) {
        clearTimeout(timerId);
        timerId = setTimeout(() => func.apply(this, args), delay);
    };
}

input.addEventListener("input", debounce(function() {
    if (this.value.length < 3) return;

    fetch(\`/address/\${encodeURIComponent(this.value)}\`)
        .then(res => res.json())
        .then(data => renderSuggestions(data));
}, 700));`,
            },
        ],
    },

    "multiplayer-card-game": {
        title: "Multiplayer Card Game",

        overview:
            "A real-time multiplayer card game built as a state-driven game engine, where all gameplay is derived from server-managed state. Players create or join rooms, and the server processes actions, validates them against game rules, and broadcasts updates to all connected clients. The game supports custom rule sets, draw stacking, multi-card plays, and player reconnection without losing state.",

        contribution:
            "Independently designed and built the entire application, including the backend game engine, real-time communication layer, and React frontend. Focused on server-authoritative state management, reliable session handling across reconnections, and deploying the full stack to production.",

        technical: [
            "Frontend: React + TypeScript with responsive game interface",
            "Backend: Node.js + Express",
            "Real-time communication using Socket.IO",
            "In-memory server-side state management",
            "Centralised game controller handling rule validation and state transitions",
            "Deployed to Render with dynamic client–server configuration",
        ],

        challenges: [
            "Handling player reconnection when socket IDs change but game state must persist",
            "Designing a state-driven system where all client output depends on server state",
            "Implementing complex rule validation including draw stacking and multi-card plays",
            "Ensuring consistent state synchronisation across multiple clients",
            "Managing edge cases such as deck exhaustion and discard-pile reshuffling",
        ],

        architecture: [
            "Game state is stored in memory on the server as the single source of truth",
            "Clients send actions (e.g. play_card, take_draw) via WebSocket events",
            "The server validates actions through a central game controller",
            "Updated game state is broadcast to all players via game_update events",
            "Player identity is maintained using sessionId instead of socketId to handle reconnections",
        ],
        architectureLayers: [
            {
                title: "Client",
                items: ["React UI", "User actions"],
            },
            {
                title: "Transport",
                items: ["Socket.IO", "WebSocket events"],
            },
            {
                title: "Game Controller",
                items: ["Rule validation", "Turn logic", "Game engine"],
            },
            {
                title: "Game State",
                items: ["In-memory state", "Single source of truth"],
            },
        ],
        decisions: [
            "Used in-memory state instead of a database to match project scope and reduce complexity",
            "Made the server the single source of truth to prevent client desynchronisation",
            "Decoupled player identity from socket connections using a persistent sessionId",
        ],

        highlights: [
            "Built a centralised game controller to manage rules and state transitions",
            "Implemented session-based player identification to handle reconnects reliably",
            "Designed flexible rule validation supporting stacking and multi-card plays",
            "Handled deck exhaustion by dynamically reshuffling the discard pile",
            "Deployed a playable live demo with environment-aware frontend configuration",
        ],
        examples: [
            {
                title: "Turn Rotation Logic",
                description:
                    "Turn rotation and direction are handled using a state-based approach, where direction is represented as 1 or -1. This allows flexible control of turn flow, including reverse mechanics.",
                code: `function rotateBy(game, steps) {
    game.currentPlayerIndex =
        (game.currentPlayerIndex +
        steps * game.direction +
        game.players.length) %
        game.players.length;
}`,
            },
            {
                title: "Card Validation System",
                description:
                    "Validates whether a player's move is legal based on current game state, including colour matching, value matching, and multi-card constraints.",
                code: `function cardValidation(cards, game) {
    const topCard = game.discardPile.at(-1);
    const colorToMatch = game.activeColor || topCard.color;

    const isValidFirstCard =
        cards[0].color === colorToMatch ||
        cards[0].value === topCard.value ||
        cards[0].color === "wild";

    if (!isValidFirstCard) return false;

    if (cards.length > 1) {
        const isSameValue = cards.every(c => c.value === cards[0].value);
        if (!isSameValue) return false;
    }

    return true;
}`,
            },
            {
                title: "Session-Based Reconnection Handling",
                description:
                    "Players are identified by a sessionId that persists across socket connections. On reconnect, the server re-associates the player with their existing game state and sends their private hand.",
                code: `socket.on("request_current_game_state", ({ roomId }) => {
    const gameState = gameStates[roomId];
    const playerId = socket.data.sessionId;

    if (!gameState) return;

    const player = roomState.players.find(p => p.id === playerId);
    if (player) player.socketId = socket.id;

    const { hands, ...publicGameState } = gameState;

    socket.emit("current_game_state", {
        gameState: publicGameState,
        hand: gameState.hands[playerId],
    });
});`,
            },
        ],
    },

    "personal-finance-tracker": {
        title: "Personal Finance Tracker",

        overview:
            "A TypeScript monorepo for tracking personal expenses, structured with production concerns in mind. The project uses a layered backend architecture, JWT authentication with refresh tokens, PostgreSQL via Prisma, and shared Zod schemas to keep client and server validation consistent. It is actively being extended beyond its initial authentication foundation into full expense management.",

        contribution:
            "Independently designed and developed the application with a focus on maintainable architecture rather than rushing features. Prioritised authentication persistence, global error handling, shared validation schemas, and a testable backend structure that can grow as functionality is added.",

        technical: [
            "Monorepo: npm workspaces with shared packages",
            "Frontend: React + TypeScript (Vite)",
            "Backend: Express with controller → service → repository layers",
            "Database: PostgreSQL with Prisma ORM and migrations",
            "Authentication: JWT access tokens with HTTP-only refresh token cookies",
            "Validation: shared Zod schemas across client and server",
            "Testing: Vitest unit and integration tests",
            "Logging: structured logging with Pino",
        ],

        challenges: [
            "Handling authentication persistence so users stay logged in across page refreshes",
            "Designing a global error handling strategy for consistent API responses",
            "Structuring a monorepo so shared types and validation stay in sync",
            "Balancing feature development with code quality and test coverage",
        ],

        architecture: [
            "Monorepo separates client, server, and shared packages",
            "Controllers handle HTTP concerns; services contain business logic; repositories manage data access",
            "Refresh tokens are hashed before storage; access tokens are short-lived and sent via Authorization header",
            "A centralised error handler maps domain errors to consistent HTTP responses",
        ],
        architectureLayers: [
            {
                title: "Client",
                items: ["React UI", "Auth context", "Axios API client"],
            },
            {
                title: "Shared Package",
                items: ["Zod schemas", "Shared TypeScript types"],
            },
            {
                title: "API Layer",
                items: ["Express routes", "Auth & validation middleware"],
            },
            {
                title: "Business Logic",
                items: ["Services", "Domain error types"],
            },
            {
                title: "Data Layer",
                items: ["Prisma ORM", "PostgreSQL"],
            },
        ],
        decisions: [
            "Chose a monorepo with a shared Zod package to keep validation consistent across the stack",
            "Used separate access and refresh tokens to balance security with a smooth login experience",
            "Applied a three-tier backend structure to isolate business logic and improve testability",
            "Hashed refresh tokens before database storage rather than storing them in plaintext",
        ],

        highlights: [
            "Built a layered backend architecture following separation of concerns",
            "Implemented persistent authentication via refresh token cookies",
            "Shared Zod schemas between frontend and backend for type-safe validation",
            "Wrote unit and integration tests for auth, middleware, and core utilities",
            "Configured structured logging and a dedicated test database environment",
        ],

        examples: [
            {
                title: "Persistent Authentication on Page Load",
                description:
                    "On mount, the client silently refreshes the access token using the HTTP-only refresh cookie, so users remain logged in after a page reload.",
                code: `useEffect(() => {
    const refresh = async () => {
        try {
            const res = await api.get("/auth/refresh");
            setAccessToken(res.data.accessToken);
        } catch {
            setAccessToken(null);
        } finally {
            setIsLoading(false);
        }
    };
    refresh();
}, []);`,
            },
            {
                title: "Shared Validation Schema",
                description:
                    "Expense input validation is defined once in the shared package and used by both client forms and server middleware, preventing schema drift.",
                code: `export const CreateExpenseSchema = z.object({
    amount: z
        .string()
        .regex(
            /^\\d+(\\.\\d{1,2})?$/,
            "Amount must be a valid number with up to 2 decimal places",
        ),
    description: z.string().min(1).max(255).optional(),
    categoryId: z.string(),
});`,
            },
            {
                title: "Secure Refresh Token Storage",
                description:
                    "Refresh tokens are hashed before being stored in the database, so a database leak does not expose usable session tokens.",
                code: `async storeRefreshToken(token: string, userId: number) {
    const tokenHash = await hashToken(token);
    await prisma.refreshToken.create({
        data: {
            tokenHash,
            userId,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
    });
}`,
            },
        ],
    },
};
