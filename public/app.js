const app = document.querySelector('#app');

const savedUser = JSON.parse(localStorage.getItem('resumoraUser') || 'null');
const savedHistory = JSON.parse(localStorage.getItem('resumoraHistory') || '[]');

const state = {
    user: savedUser ? {
        name: savedUser.name,
        email: savedUser.email
    } : null,
    history: Array.isArray(savedHistory) ? savedHistory : []
};

const icons = {
    home: '⌂',
    dashboard: '▦',
    analyzer: '⌁',
    results: '✦',
    history: '◷',
    profile: '◉',
    tips: '☼',
    about: 'i',
    contact: '✉',
    privacy: '⌘'
};

const go = (p) => {
    location.hash = p;
    window.scrollTo(0, 0);
};

const openAnalyzer = () => {
    if (state.user) {
        go('analyzer');
    } else {
        go('login');
    }
};

const toast = (t) => {
    let e = document.createElement('div');
    e.className = 'toast';
    e.textContent = t;
    document.body.append(e);

    setTimeout(() => e.remove(), 2600);
};

const nav = () => `
<nav class="nav">

    <div class="logo" onclick="go('home')">
        resu<span>mora</span>.
    </div>

    <div class="nav-links">

        <button onclick="openAnalyzer()">
            Analyzer
        </button>

        <button onclick="go('tips')">
            Resources
        </button>

        <button onclick="go('about')">
            About
        </button>

        <button onclick="go('contact')">
            Contact
        </button>

    </div>

    <div class="nav-actions">

        <button
            class="btn ghost small"
            onclick="go('login')"
        >
            Log in
        </button>

        <button
            class="btn light small"
            onclick="go('register')"
        >
            Get started
        </button>

    </div>

</nav>
`;

const footer = () => `
<footer class="footer">

    <div>

        <div class="logo">
            resu<span>mora</span>.
        </div>

        <p>
            Helping people turn their experience into a resume
            that gets seen, understood, and remembered.
        </p>

    </div>

    <div>

        <h4>
            Explore
        </h4>

        <button
            class="link"
            onclick="openAnalyzer()"
        >
            Resume analyzer
        </button>

        <button
            class="link"
            onclick="go('tips')"
        >
            Resume tips
        </button>

        <button
            class="link"
            onclick="go('about')"
        >
            How it works
        </button>

    </div>

    <div>

        <h4>
            Your privacy
        </h4>

        <button
            class="link"
            onclick="go('privacy')"
        >
            Privacy policy
        </button>

        <button
            class="link"
            onclick="go('privacy')"
        >
            Terms of use
        </button>

        <button
            class="link"
            onclick="go('contact')"
        >
            Send feedback
        </button>

    </div>

</footer>
`;

function home() {

    return `
    ${nav()}

    <section class="hero">

        <div class="hero-wrap">

            <div>

                <p class="eyebrow">
                    YOUR RESUME, REIMAGINED
                </p>

                <h1>
                    Be the candidate<br>
                    they <i>remember.</i>
                </h1>

                <p>
                    Resumora is your AI-powered resume partner.
                    Uncover the right keywords, refine every bullet,
                    and make your experience impossible to overlook.
                </p>

                <div class="hero-buttons">

                    <button
                        class="btn"
                        onclick="openAnalyzer()"
                    >
                        Analyze my resume →
                    </button>

                    <button
                        class="btn ghost"
                        onclick="go('register')"
                    >
                        Create free account
                    </button>

                </div>

            </div>

            <div class="hero-art">

                <div class="resume-sheet">

                    <b>
                        Start today
                    </b>

                    <small>
                        Build a Resume that gets Noticed · know your score
                    </small>

                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>

                    <div class="circle">
                        82%
                    </div>

                </div>

            </div>

        </div>

    </section>

    <section class="section">

        <div class="heading">

            <div>

                <p class="eyebrow">
                    A BETTER WAY TO APPLY
                </p>

                <h2>
                    Every application, sharpened.
                </h2>

            </div>

            <p>
                Helpful feedback that translates your accomplishments
                into confident, ATS-friendly language.
            </p>

        </div>

        <div class="feature-grid">

            <article class="feature">

                <div class="icon">
                    ⌁
                </div>

                <h3>
                    ATS intelligence
                </h3>

                <p>
                    See how your resume performs against applicant
                    tracking systems before you submit.
                </p>

            </article>

            <article class="feature">

                <div class="icon">
                    ✦
                </div>

                <h3>
                    Keyword clarity
                </h3>

                <p>
                    Find the skills and phrases your target role
                    is looking for—without keyword stuffing.
                </p>

            </article>

            <article class="feature">

                <div class="icon">
                    ↗
                </div>

                <h3>
                    Actionable rewrites
                </h3>

                <p>
                    Turn vague responsibilities into clear,
                    achievement-focused statements.
                </p>

            </article>

        </div>

    </section>

    <section class="how">

        <div class="section">

            <p
                class="eyebrow"
                style="color:#fff"
            >
                HOW IT WORKS
            </p>

            <h2>
                From upload to upgrade, in minutes.
            </h2>

            <div class="step-grid">

                <div class="step">

                    <b>
                        01
                    </b>

                    <h3>
                        Upload your resume
                    </h3>

                    <p>
                        Bring a PDF or DOCX and the job description
                        you’re aiming for.
                    </p>

                </div>

                <div class="step">

                    <b>
                        02
                    </b>

                    <h3>
                        Let AI do the reading
                    </h3>

                    <p>
                        We assess structure, skills, language,
                        and alignment with the role.
                    </p>

                </div>

                <div class="step">

                    <b>
                        03
                    </b>

                    <h3>
                        Make every word count
                    </h3>

                    <p>
                        Use focused feedback to make confident edits,
                        then measure the difference.
                    </p>

                </div>

            </div>

        </div>

    </section>

    <section class="section">

        <div class="heading">

            <div>

                <p class="eyebrow">
                    THE RESUMORA DIFFERENCE
                </p>

                <h2>
                    Built to give your work<br>
                    the stage it deserves.
                </h2>

            </div>

        </div>

        <div class="benefits">

            <article class="benefit">

                <h3>
                    Clearer story
                </h3>

                <p>
                    Connect your experience to a narrative employers
                    can quickly understand.
                </p>

            </article>

            <article class="benefit">

                <h3>
                    More confidence
                </h3>

                <p>
                    Know exactly what is strong, what needs work,
                    and where to begin.
                </p>

            </article>

            <article class="benefit">

                <h3>
                    Better opportunities
                </h3>

                <p>
                    Match your resume to the roles where your
                    skills will stand out.
                </p>

            </article>

        </div>

    </section>

    ${footer()}
    `;
}

function shell(active, content) {

    let links = [
        'dashboard',
        'analyzer',
        'results',
        'history',
        'profile',
        'tips',
        'about',
        'contact',
        'privacy'
    ];

    return `
    <div class="app-shell">

        <aside class="sidebar">

            <div
                class="logo"
                onclick="go('home')"
            >
                resu<span>mora</span>.
            </div>

            ${links.map(x => `

                <button
                    class="side-link ${active === x ? 'active' : ''}"
                    onclick="${x === 'analyzer' ? 'openAnalyzer()' : `go('${x}')`}"
                >

                    <span>
                        ${icons[x]}
                    </span>

                    ${
                        x === 'results'
                            ? 'Analysis results'
                            : x === 'tips'
                                ? 'Tips & resources'
                                : x === 'privacy'
                                    ? 'Privacy & terms'
                                    : x[0].toUpperCase() + x.slice(1)
                    }

                </button>

            `).join('')}

            <div class="side-bottom">

                <button
                    class="side-link"
                    onclick="go('home')"
                >
                    ← Back to website
                </button>

                <button
                    class="side-link"
                    onclick="logout()"
                >
                    ↪ Log out
                </button>

            </div>

        </aside>

        <main class="main">

            <div class="topbar">

                <h1>

                    ${
                        active === 'dashboard'
                            ? 'Overview'
                            : active === 'tips'
                                ? 'Tips & resources'
                                : active === 'privacy'
                                    ? 'Privacy & terms'
                                    : active[0].toUpperCase() + active.slice(1)
                    }

                </h1>

                <div class="user">

                    <div>

                        <b>
                            ${state.user.name}
                        </b>

                        <br>

                        <span
                            style="color:var(--muted)"
                        >
                            Free plan
                        </span>

                    </div>

                    <div class="avatar">
                        ${state.user.name[0].toUpperCase()}
                    </div>

                </div>

            </div>

            ${content}

        </main>

    </div>
    `;
}

const rows = () =>

    state.history.map((r, i) => `

        <tr>

            <td>
                <b>
                    ${r[0]}
                </b>
            </td>

            <td>
                ${r[1]}
            </td>

            <td>
                ${r[2]}
            </td>

            <td>

                <span class="score-pill">
                    ${r[3]}/100
                </span>

            </td>

            <td>

                <button
                    onclick="go('results')"
                >
                    View
                </button>

                <button
                    onclick="deleteItem(${i})"
                >
                    Delete
                </button>

            </td>

        </tr>

    `).join('');

function dashboard() {

    if (!state.user) {
        go('login');
        return;
    }

    const count = state.history.length;

    const avg = count
        ? Math.round(
            state.history.reduce(
                (sum, r) => sum + Number(r[3] || 0),
                0
            ) / count
        )
        : 0;

    const progress = count
        ? Math.min(100, Math.round(avg * 0.8))
        : 0;

    return shell(
        'dashboard',
        `

        <section class="dash-hero">

            <div>

                <h2>
                    HELLO, ${state.user.name}.
                </h2>

                <p>
                    One smart edit can change where your resume
                    takes you next.
                </p>

            </div>

            <button
                class="btn"
                onclick="openAnalyzer()"
            >
                + Analyze a resume
            </button>

        </section>

        <section class="stats">

            <div class="stat">

                <small>
                    ANALYSES COMPLETED
                </small>

                <b>
                    ${count}
                </b>

            </div>

            <div class="stat">

                <small>
                    AVERAGE ATS SCORE
                </small>

                <b>
                    ${avg}
                    <span style="font-size:13px">
                        /100
                    </span>
                </b>

            </div>

            <div class="stat">

                <small>
                    KEYWORDS ADDED
                </small>

                <b>
                    ${count ? count * 6 : 0}
                </b>

            </div>

            <div class="stat">

                <small>
                    RESUME PROGRESS
                </small>

                <b>
                    ${progress}%
                </b>

            </div>

        </section>

        <section class="dash-grid">

            <div class="card">

                <h3>
                    Recent analyses
                </h3>

                ${
                    state.history.length
                        ? state.history
                            .slice(0, 3)
                            .map(r => `

                                <div class="analysis-row">

                                    <div class="file-icon">
                                        ▤
                                    </div>

                                    <div>

                                        <b>
                                            ${r[0]}
                                        </b>

                                        <span>
                                            ${r[1]} · ${r[2]}
                                        </span>

                                    </div>

                                    <span class="score-pill">
                                        ${r[3]}/100
                                    </span>

                                </div>

                            `)
                            .join('')
                        : `

                            <p
                                style="color:var(--muted);font-size:13px"
                            >
                                No resume analyses yet.
                                Start by analyzing your first resume.
                            </p>

                        `
                }

                <button
                    class="link"
                    onclick="go('history')"
                >
                    View all history →
                </button>

            </div>

            <div class="card">

                <h3>
                    Resume improvement
                </h3>

                <small
                    style="color:var(--muted);font-size:12px"
                >
                    ${
                        count
                            ? 'Keep refining your resume based on your latest analysis.'
                            : 'Analyze a resume to start tracking your progress.'
                    }
                </small>

                <div class="progress">

                    <i
                        style="width:${progress}%"
                    ></i>

                </div>

                <b style="font-size:12px">
                    ${progress}% complete
                </b>

                <div class="action-list">

                    <button
                        onclick="openAnalyzer()"
                    >
                        ⌁ Match a job description
                    </button>

                    <button
                        onclick="go('tips')"
                    >
                        ☼ Explore resume tips
                    </button>

                </div>

            </div>

        </section>

        `
    );
}

function analyzer() {

    return shell(
        'analyzer',
        `

        <div class="view-title">

            <h1>
                Analyze your resume
            </h1>

            <p>
                Upload your file and tell us about the role
                you want. Your review will be ready in moments.
            </p>

        </div>

        <section class="form-card wide">

            <div
                class="upload-box"
                id="drop"
            >

                <input
                    id="resumeFile"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    hidden
                >

                <div
                    style="font-size:30px;color:var(--orange)"
                >
                    ⇧
                </div>

                <strong>
                    Drop your PDF or DOCX here
                </strong>

                <p>
                    Maximum 8 MB · Your document is handled privately
                </p>

                <button
                    class="btn small"
                    onclick="document.querySelector('#resumeFile').click()"
                >
                    Choose file
                </button>

                <small id="fileMsg"></small>

            </div>

            <div class="field">

                <label>
                    PASTE RESUME TEXT
                    (FOR A MORE PRECISE REVIEW)
                </label>

                <textarea
                    id="resumeText"
                    placeholder="Paste your resume text here..."
                ></textarea>

            </div>

            <div class="field">

                <label>
                    JOB DESCRIPTION
                </label>

                <textarea
                    id="jobDescription"
                    placeholder="Paste the job description you want to target..."
                ></textarea>

            </div>

            <button
                class="btn"
                id="analyze"
            >
                Analyze my resume →
            </button>

        </section>

        `
    );
}

function results() {

    if (!state.user) {
        go('login');
        return;
    }

    const score =
        sessionStorage.getItem('score') || 0;

    return shell(
        'results',
        `

        <div class="view-title">

            <h1>
                Your analysis is ready
            </h1>

            <p>
                Here’s a practical roadmap for turning
                a good resume into a great one.
            </p>

        </div>

        <section class="results-grid">

            <div class="score-panel">

                <h3>
                    ATS COMPATIBILITY SCORE
                </h3>

                <div
                    class="big-score"
                    id="ats"
                >
                    ${score}
                    <span>
                        /100
                    </span>
                </div>

                <div class="progress">

                    <i
                        style="width:${score}%"
                    ></i>

                </div>

                <p>
                    Your resume has a strong foundation.
                    A few targeted edits can make it more
                    relevant to your role.
                </p>

            </div>

            <div class="metric-grid">

                <div class="metric">

                    <small>
                        RESUME STRENGTH
                    </small>

                    <b>
                        82
                        <span style="font-size:13px">
                            /100
                        </span>
                    </b>

                </div>

                <div class="metric">

                    <small>
                        KEYWORD MATCH
                    </small>

                    <b>
                        68%
                    </b>

                </div>

                <div class="metric">

                    <small>
                        SKILLS DETECTED
                    </small>

                    <b>
                        14
                    </b>

                </div>

                <div class="metric">

                    <small>
                        IMPROVEMENTS
                    </small>

                    <b>
                        07
                    </b>

                </div>

            </div>

        </section>

        <section
            class="results-grid"
            style="margin-top:18px"
        >

            <div class="card">

                <h3>
                    What to improve next
                </h3>

                <ul class="result-list">

                    <li>
                        <b>
                            Missing keywords:
                        </b>

                        stakeholder management,
                        A/B testing, user research, Figma
                    </li>

                    <li>
                        <b>
                            Experience:
                        </b>

                        Add outcomes and metrics to
                        3 responsibility-led bullet points.
                    </li>

                    <li>
                        <b>
                            Formatting:
                        </b>

                        Keep dates aligned and use one
                        consistent heading style.
                    </li>

                    <li>
                        <b>
                            Grammar:
                        </b>

                        Replace passive phrasing in
                        your professional summary.
                    </li>

                </ul>

            </div>

            <div class="card">

                <h3>
                    Skills found
                </h3>

                <p
                    style="font-size:13px;color:var(--muted);line-height:2"
                >
                    Product strategy · Collaboration · UX design ·
                    Agile · Research · Communication · Problem solving
                </p>

                <h3 style="margin-top:25px">
                    Overall AI feedback
                </h3>

                <p
                    style="font-size:12px;color:var(--muted);line-height:1.7"
                >
                    Your resume communicates valuable experience.
                    Make your impact easier to scan by leading with
                    outcomes, using stronger action verbs, and
                    tailoring skills to each application.
                </p>

                <button
                    class="btn small"
                    onclick="openAnalyzer()"
                >
                    Analyze another version
                </button>

            </div>

        </section>

        `
    );
}

function history() {

    if (!state.user) {
        go('login');
        return;
    }

    return shell(
        'history',
        `

        <div class="view-title">

            <h1>
                Resume history
            </h1>

            <p>
                Review past analyses and compare how
                your resume has improved.
            </p>

        </div>

        <table class="table">

            <thead>

                <tr>

                    <th>
                        Resume
                    </th>

                    <th>
                        Date
                    </th>

                    <th>
                        Job applied for
                    </th>

                    <th>
                        ATS score
                    </th>

                    <th>
                        Actions
                    </th>

                </tr>

            </thead>

            <tbody id="historyRows">

                ${rows()}

            </tbody>

        </table>

        `
    );
}

function profile() {

    if (!state.user) {
        go('login');
        return;
    }

    return shell(
        'profile',
        `

        <div class="view-title">

            <h1>
                Profile & account
            </h1>

            <p>
                Manage your personal details and account settings.
            </p>

        </div>

        <section class="form-card">

            <div
                class="user"
                style="margin-bottom:25px"
            >

                <div
                    class="avatar"
                    style="width:58px;height:58px;font-size:22px"
                >
                    ${state.user.name[0].toUpperCase()}
                </div>

                <div>

                    <b>
                        ${state.user.name}
                    </b>

                    <br>

                    <span
                        style="font-size:12px;color:var(--muted)"
                    >
                        ${state.user.email}
                    </span>

                </div>

            </div>

            <div class="field">

                <label>
                    FULL NAME
                </label>

                <input
                    id="pname"
                    value="${state.user.name}"
                >

            </div>

            <div class="field">

                <label>
                    EMAIL ADDRESS
                </label>

                <input
                    id="pemail"
                    type="email"
                    value="${state.user.email}"
                >

            </div>

            <button
                class="btn"
                onclick="saveProfile()"
            >
                Save changes
            </button>

            <hr
                style="border:0;border-top:1px solid var(--line);margin:28px 0"
            >

            <h3 style="font-size:15px">
                Change password
            </h3>

            <div class="field">

                <label>
                    CURRENT PASSWORD
                </label>

                <input
                    id="currentPassword"
                    type="password"
                    placeholder="Enter current password"
                >

            </div>

            <div class="field">

                <label>
                    NEW PASSWORD
                </label>

                <input
                    id="newPassword"
                    type="password"
                    placeholder="At least 8 characters"
                >

            </div>

            <div class="field">

                <label>
                    CONFIRM NEW PASSWORD
                </label>

                <input
                    id="confirmPassword"
                    type="password"
                    placeholder="Re-enter new password"
                >

            </div>

            <button
                class="btn ghost"
                style="color:var(--navy);border-color:var(--line)"
                onclick="changePassword()"
            >
                Update password
            </button>

            <button
                class="link"
                style="display:block;margin-top:20px"
                onclick="logout()"
            >
                Log out
            </button>

        </section>

        `
    );
}

function tips() {

    let ts = [

        [
            '01',
            'Make your summary specific',
            'Use 2–3 lines to say what you do, who you help, and the impact you create.'
        ],

        [
            '02',
            'Choose the right skills',
            'Mirror relevant hard skills from the job description, then support them with proof.'
        ],

        [
            '03',
            'Avoid common mistakes',
            'Skip dense paragraphs, generic objectives, and outdated contact details.'
        ],

        [
            '04',
            'Prepare for interviews',
            'Turn your strongest resume accomplishments into concise STAR stories.'
        ]

    ];

    return shell(
        'tips',
        `

        <div class="view-title">

            <h1>
                Resume tips & resources
            </h1>

            <p>
                Simple, trusted guidance to help you build an
                ATS-friendly resume and prepare for what comes next.
            </p>

        </div>

        <div class="notice">

            <b>
                ATS-friendly essential:
            </b>

            Use standard headings, simple formatting,
            and keywords that naturally match the job description.

        </div>

        <section
            class="tips"
            style="margin-top:18px"
        >

            ${ts.map(t => `

                <article class="tip">

                    <b>
                        ${t[0]}
                    </b>

                    <h3>
                        ${t[1]}
                    </h3>

                    <p>
                        ${t[2]}
                    </p>

                    <button
                        class="link"
                        onclick="toast('Tip saved to your reading list.')"
                    >
                        Save this tip →
                    </button>

                </article>

            `).join('')}

        </section>

        `
    );
}

function about() {

    return shell(
        'about',
        `

        <div class="view-title">

            <h1>
                About Resumora
            </h1>

            <p>
                Career tools designed to make great work visible.
            </p>

        </div>

        <section class="form-card wide">

            <h2
                style="font:700 35px 'Playfair Display';margin-top:0"
            >
                Thoughtful AI for<br>
                your next opportunity.
            </h2>

            <div class="tips">

                <div>

                    <h3>
                        What we do
                    </h3>

                    <p
                        style="font-size:13px;color:var(--muted);line-height:1.7"
                    >
                        Resumora reviews resumes for ATS readability,
                        keyword alignment, clarity, and impact—then
                        turns its findings into useful next steps.
                    </p>

                    <h3>
                        How our AI works
                    </h3>

                    <p
                        style="font-size:13px;color:var(--muted);line-height:1.7"
                    >
                        Your resume is compared with practical
                        recruiting principles and the role description
                        you provide. You remain in control of every edit.
                    </p>

                </div>

                <div>

                    <h3>
                        Built with
                    </h3>

                    <p
                        style="font-size:13px;color:var(--muted);line-height:1.7"
                    >
                        Node.js, Express, secure uploads,
                        and an accessible responsive web interface.
                    </p>

                    <h3>
                        Our purpose
                    </h3>

                    <p
                        style="font-size:13px;color:var(--muted);line-height:1.7"
                    >
                        We believe people should spend less time
                        guessing what employers want, and more time
                        showing the value they bring.
                    </p>

                </div>

            </div>

        </section>

        `
    );
}

function contact() {

    return shell(
        'contact',
        `

        <div class="view-title">

            <h1>
                Contact & feedback
            </h1>

            <p>
                Have an idea, question, or something we can improve?
                We’d like to hear it.
            </p>

        </div>

        <section class="form-card">

            <div class="field">

                <label>
                    NAME
                </label>

                <input
                    id="cname"
                    placeholder="Your name"
                >

            </div>

            <div class="field">

                <label>
                    EMAIL
                </label>

                <input
                    id="cemail"
                    type="email"
                    placeholder="you@example.com"
                >

            </div>

            <div class="field">

                <label>
                    MESSAGE
                </label>

                <textarea
                    id="cmessage"
                    placeholder="Tell us what’s on your mind..."
                ></textarea>

            </div>

            <button
                class="btn"
                onclick="sendFeedback()"
            >
                Submit feedback
            </button>

        </section>

        `
    );
}

function privacy() {

    return shell(
        'privacy',
        `

        <div class="view-title">

            <h1>
                Privacy policy & terms
            </h1>

            <p>
                Your resume contains personal information.
                Here’s how we treat it.
            </p>

        </div>

        <section class="form-card wide">

            <h3>
                Privacy first
            </h3>

            <p
                style="font-size:13px;color:var(--muted);line-height:1.8"
            >
                Documents are used only to provide your requested
                analysis. This demonstration application stores
                uploaded files locally for the session and does not
                sell resume data.
            </p>

            <h3>
                Terms of use
            </h3>

            <p
                style="font-size:13px;color:var(--muted);line-height:1.8"
            >
                Resumora provides guidance, not hiring guarantees.
                Always review AI suggestions for accuracy and make
                sure your resume truthfully reflects your experience.
            </p>

            <h3>
                Your control
            </h3>

            <p
                style="font-size:13px;color:var(--muted);line-height:1.8"
            >
                You can delete analysis history using the History page.
            </p>

        </section>

        `
    );
}

function auth(type) {

    let reg = type === 'register';

    return `
    <div class="auth">

        <section class="auth-side">

            <div class="logo">
                resu<span style="color:var(--navy)">mora</span>.
            </div>

            <h1>
                Your next chapter starts with a stronger story.
            </h1>

            <p>
                Join people using clear, kind AI feedback to turn
                their experience into opportunity.
            </p>

        </section>

        <section class="auth-card">

            <div
                class="logo"
                style="color:var(--navy);margin-bottom:45px"
                onclick="go('home')"
            >
                resu<span>mora</span>.
            </div>

            <h2>
                ${reg ? 'Create your account' : 'Welcome back'}
            </h2>

            <p>
                ${
                    reg
                        ? 'Start reviewing your resume for free.'
                        : 'Log in to continue improving your resume.'
                }
            </p>

            ${
                reg
                    ? `

                    <div class="field">

                        <label>
                            FULL NAME
                        </label>

                        <input
                            id="authname"
                            placeholder="Your name"
                            autocomplete="name"
                        >

                        <small
                            id="nameError"
                            class="input-error"
                        ></small>

                    </div>

                    `
                    : ''
            }

            <div class="field">

                <label>
                    EMAIL
                </label>

                <input
                    id="authemail"
                    type="email"
                    placeholder="you@example.com"
                    autocomplete="email"
                >

                <small
                    id="emailError"
                    class="input-error"
                ></small>

            </div>

            <div class="field">

                <label>
                    PASSWORD
                </label>

                <input
                    id="authpassword"
                    type="password"
                    placeholder="At least 8 characters"
                    autocomplete="${reg ? 'new-password' : 'current-password'}"
                >

                <small
                    id="passwordError"
                    class="input-error"
                ></small>

            </div>

            ${
                reg
                    ? `

                    <div class="field">

                        <label>
                            CONFIRM PASSWORD
                        </label>

                        <input
                            id="authconfirm"
                            type="password"
                            placeholder="Re-enter your password"
                            autocomplete="new-password"
                        >

                        <small
                            id="confirmError"
                            class="input-error"
                        ></small>

                    </div>

                    `
                    : ''
            }

            ${
                !reg
                    ? `

                    <div class="auth-links">

                        <button
                            class="link"
                            onclick="forgotPassword()"
                        >
                            Forgot password?
                        </button>

                    </div>

                    `
                    : ''
            }

            <button
                class="btn"
                style="width:100%"
                onclick="completeAuth('${type}')"
            >
                ${reg ? 'Create account' : 'Log in'} →
            </button>

            <div class="auth-links">

                <span>
                    ${
                        reg
                            ? 'Already have an account?'
                            : 'New to Resumora?'
                    }
                </span>

                <button
                    class="link"
                    onclick="go('${reg ? 'login' : 'register'}')"
                >
                    ${reg ? 'Log in' : 'Create account'}
                </button>

            </div>

        </section>

    </div>
    `;
}

function render() {

    let p =
        location.hash.slice(1) ||
        'home';

    const privatePages = [
        'dashboard',
        'analyzer',
        'results',
        'history',
        'profile'
    ];

    if (
        privatePages.includes(p) &&
        !state.user
    ) {

        go('login');

        return;
    }

    const map = {
        home,
        dashboard,
        analyzer,
        results,
        history,
        profile,
        tips,
        about,
        contact,
        privacy,
        login: () => auth('login'),
        register: () => auth('register')
    };

    app.innerHTML =
        (map[p] || home)();

    bindAnalyzer();
}

function bindAnalyzer() {

    let f =
        document.querySelector('#resumeFile');

    if (!f) return;

    f.onchange = async () => {

        let file =
            f.files[0];

        let m =
            document.querySelector('#fileMsg');

        if (!file) return;

        if (!/\.(pdf|docx?)$/i.test(file.name)) {

            m.textContent =
                'Please choose a PDF, DOC, or DOCX file.';

            f.value = '';

            return;
        }

        if (
            file.size >
            8 * 1024 * 1024
        ) {

            m.textContent =
                'File must be smaller than 8 MB.';

            f.value = '';

            return;
        }

        m.textContent =
            'Uploading ' +
            file.name +
            '…';

        let d =
            new FormData();

        d.append(
            'resume',
            file
        );

        try {

            let r =
                await fetch(
                    '/api/upload',
                    {
                        method: 'POST',
                        body: d
                    }
                );

            let x =
                await r.json();

            m.textContent =
                x.error ||
                '✓ ' +
                file.name +
                ' is ready to analyze.';

        } catch {

            m.textContent =
                'Upload failed. Please try again.';
        }
    };

    document.querySelector('#analyze').onclick =
        async () => {

            let b =
                document.querySelector('#analyze');

            let txt =
                document.querySelector('#resumeText')
                    .value
                    .trim();

            let job =
                document.querySelector('#jobDescription')
                    .value
                    .trim();

            if (
                !f.files[0] &&
                !txt
            ) {

                toast(
                    'Please upload a resume or paste your resume text.'
                );

                return;
            }

            if (
                job.length > 0 &&
                job.length < 30
            ) {

                toast(
                    'Job description should be at least 30 characters.'
                );

                return;
            }

            b.textContent =
                'Analyzing…';

            b.disabled = true;

            try {

                let r =
                    await fetch(
                        '/api/analyze',
                        {
                            method: 'POST',

                            headers: {
                                'Content-Type':
                                    'application/json'
                            },

                            body: JSON.stringify({
                                resumeText: txt
                            })
                        }
                    );

                let x =
                    await r.json();

                if (!r.ok) {

                    throw new Error(
                        x.error ||
                        'Analysis failed'
                    );
                }

                let score =
                    Math.round(
                        x.score || 0
                    );

                sessionStorage.setItem(
                    'score',
                    score
                );

                state.history.unshift([
                    f.files[0]?.name ||
                        'Pasted Resume',

                    'Today',

                    job
                        ? 'Target role'
                        : 'General application',

                    score
                ]);

                localStorage.setItem(
                    'resumoraHistory',
                    JSON.stringify(
                        state.history
                    )
                );

                go('results');

            } catch (e) {

                toast(
                    e.message ||
                    'Could not complete analysis.'
                );

            } finally {

                b.disabled = false;

                b.textContent =
                    'Analyze my resume →';
            }
        };
}

function validEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function completeAuth(type) {

    const emailInput =
        document.querySelector('#authemail');

    const passwordInput =
        document.querySelector('#authpassword');

    const emailError =
        document.querySelector('#emailError');

    const passwordError =
        document.querySelector('#passwordError');

    if (emailError)
        emailError.textContent = '';

    if (passwordError)
        passwordError.textContent = '';

    emailInput.style.borderColor = '';

    passwordInput.style.borderColor = '';

    const email =
        emailInput.value
            .trim()
            .toLowerCase();

    const password =
        passwordInput.value;

    if (!email) {

        emailError.textContent =
            'Please enter your email address.';

        emailInput.style.borderColor =
            '#d9534f';

        return;
    }

    if (!validEmail(email)) {

        emailError.textContent =
            'Please enter a valid email address.';

        emailInput.style.borderColor =
            '#d9534f';

        return;
    }

    if (!password) {

        passwordError.textContent =
            'Please enter your password.';

        passwordInput.style.borderColor =
            '#d9534f';

        return;
    }

    if (password.length < 8) {

        passwordError.textContent =
            'Password must be at least 8 characters.';

        passwordInput.style.borderColor =
            '#d9534f';

        return;
    }

    if (type === 'register') {

        const nameInput =
            document.querySelector('#authname');

        const confirmInput =
            document.querySelector('#authconfirm');

        const nameError =
            document.querySelector('#nameError');

        const confirmError =
            document.querySelector('#confirmError');

        nameError.textContent = '';

        confirmError.textContent = '';

        nameInput.style.borderColor = '';

        confirmInput.style.borderColor = '';

        const name =
            nameInput.value.trim();

        const confirm =
            confirmInput.value;

        if (!name) {

            nameError.textContent =
                'Please enter your full name.';

            nameInput.style.borderColor =
                '#d9534f';

            return;
        }

        if (
            !/^[A-Za-z .'-]+$/.test(name)
        ) {

            nameError.textContent =
                'Name contains invalid characters.';

            nameInput.style.borderColor =
                '#d9534f';

            return;
        }

        if (confirm.length < 8) {

            confirmError.textContent =
                'Password must be at least 8 characters.';

            confirmInput.style.borderColor =
                '#d9534f';

            return;
        }

        if (confirm !== password) {

            confirmError.textContent =
                'Passwords do not match.';

            confirmInput.style.borderColor =
                '#d9534f';

            return;
        }

        if (
            localStorage.getItem('resumoraUser')
        ) {

            emailError.textContent =
                'An account already exists. Please log in.';

            emailInput.style.borderColor =
                '#d9534f';

            return;
        }

        const user = {
            name,
            email,
            password
        };

        localStorage.setItem(
            'resumoraUser',
            JSON.stringify(user)
        );

        state.user = {
            name,
            email
        };

        toast(
            'Account created successfully!'
        );

        go('dashboard');

        return;
    }

    const saved =
        JSON.parse(
            localStorage.getItem(
                'resumoraUser'
            ) || 'null'
        );

    if (!saved) {

        emailError.textContent =
            'No account found. Please register first.';

        emailInput.style.borderColor =
            '#d9534f';

        return;
    }

    if (
        email !== saved.email
    ) {

        emailError.textContent =
            'Wrong email address.';

        emailInput.style.borderColor =
            '#d9534f';

        return;
    }

    if (
        password !== saved.password
    ) {

        passwordError.textContent =
            'Wrong password.';

        passwordInput.style.borderColor =
            '#d9534f';

        return;
    }

    state.user = {
        name: saved.name,
        email: saved.email
    };

    toast(
        'Welcome back!'
    );

    go('dashboard');
}

function forgotPassword() {

    let email =
        prompt(
            'Enter the email used for your account:'
        );

    if (!email)
        return;

    if (!validEmail(email)) {

        return toast(
            'Please enter a valid email address.'
        );
    }

    let saved =
        JSON.parse(
            localStorage.getItem(
                'resumoraUser'
            ) || 'null'
        );

    if (
        !saved ||
        email.trim().toLowerCase() !== saved.email
    ) {

        return toast(
            'No account found with that email.'
        );
    }

    toast(
        'For this demo, use your existing password.'
    );
}

function deleteItem(i) {

    state.history.splice(
        i,
        1
    );

    localStorage.setItem(
        'resumoraHistory',
        JSON.stringify(
            state.history
        )
    );

    document.querySelector(
        '#historyRows'
    ).innerHTML =
        rows();

    toast(
        'Analysis deleted.'
    );
}

function saveProfile() {

    let name =
        document.querySelector('#pname')
            .value
            .trim();

    let email =
        document.querySelector('#pemail')
            .value
            .trim()
            .toLowerCase();

    if (!name || name.length < 2) {

        return toast(
            'Please enter your full name.'
        );
    }

    if (
        !/^[A-Za-z .'-]+$/.test(name)
    ) {

        return toast(
            'Name contains invalid characters.'
        );
    }

    if (!validEmail(email)) {

        return toast(
            'Please enter a valid email address.'
        );
    }

    let saved =
        JSON.parse(
            localStorage.getItem(
                'resumoraUser'
            ) || 'null'
        );

    if (!saved) {

        return toast(
            'Please log in again.'
        );
    }

    saved.name = name;

    saved.email = email;

    localStorage.setItem(
        'resumoraUser',
        JSON.stringify(saved)
    );

    state.user = {
        name,
        email
    };

    toast(
        'Profile saved.'
    );

    go('profile');
}

function changePassword() {

    let current =
        document.querySelector(
            '#currentPassword'
        ).value;

    let newPass =
        document.querySelector(
            '#newPassword'
        ).value;

    let confirm =
        document.querySelector(
            '#confirmPassword'
        ).value;

    let saved =
        JSON.parse(
            localStorage.getItem(
                'resumoraUser'
            ) || 'null'
        );

    if (!saved) {

        return toast(
            'Please log in again.'
        );
    }

    if (
        current !== saved.password
    ) {

        return toast(
            'Current password is wrong.'
        );
    }

    if (
        newPass.length < 8
    ) {

        return toast(
            'New password must be at least 8 characters.'
        );
    }

    if (
        newPass !== confirm
    ) {

        return toast(
            'New passwords do not match.'
        );
    }

    saved.password =
        newPass;

    localStorage.setItem(
        'resumoraUser',
        JSON.stringify(saved)
    );

    toast(
        'Password updated successfully.'
    );
}

function logout() {

    state.user = null;

    sessionStorage.clear();

    go('home');

    toast(
        'You have been logged out.'
    );
}

async function sendFeedback() {

    let name =
        document.querySelector(
            '#cname'
        ).value.trim();

    let email =
        document.querySelector(
            '#cemail'
        ).value.trim();

    let message =
        document.querySelector(
            '#cmessage'
        ).value.trim();

    if (!name) {

        return toast(
            'Please enter your name.'
        );
    }

    if (!validEmail(email)) {

        return toast(
            'Please enter a valid email address.'
        );
    }

    if (message.length < 10) {

        return toast(
            'Message should be at least 10 characters.'
        );
    }

    try {

        let r =
            await fetch(
                '/api/feedback',
                {
                    method: 'POST',

                    headers: {
                        'Content-Type':
                            'application/json'
                    },

                    body: JSON.stringify({
                        name,
                        email,
                        message
                    })
                }
            );

        let x =
            await r.json();

        if (!r.ok) {

            throw new Error(
                x.error ||
                'Unable to send feedback.'
            );
        }

        toast(
            'Thank you — your feedback was sent!'
        );

        document.querySelector(
            '#cmessage'
        ).value = '';

    } catch (e) {

        toast(
            e.message ||
            'Unable to send feedback right now.'
        );
    }
}

window.addEventListener(
    'hashchange',
    render
);

render();