<div align="center">
  <h1>Procurement Hub Lab</h1>
  <p><strong>From a purchase approval incident to a verified pull request</strong></p>
  <p>Investigate a budget failure in a procurement app, implement a fix, and prove it with tests and data from PostgreSQL.</p>
  <p>
    <a href="https://glaucia86.github.io/procurement-hub-lab/en/"><strong>Start the English tutorial</strong></a>
    · <a href="https://glaucia86.github.io/procurement-hub-lab/pt-br/"><strong>Português</strong></a>
    · <a href="https://glaucia86.github.io/procurement-hub-lab/es/"><strong>Español</strong></a>
  </p>
  <img src="assets/procurement-hub.webp" width="920" alt="Procurement Hub dashboard with the approval queue, available budget, and selected purchase details">
  <p><sub>The Procurement Hub demo runs on synthetic data.</sub></p>
</div>

> Explore the full walkthrough on the tutorial site. The starter files will be available with the first release. [Track the release in PR #25](https://github.com/glaucia86/grokbot-enterprise-engineering-workshop/pull/25)

## The challenge

Two purchase requests for **US$7,000** share a cost-center budget. Both approvals go through at the same time, and the cost center overspends.

| Budget | Amount committed | Overspend |
| --- | --- | --- |
| US$10,000 | US$14,000 | **US$4,000** |

This is **PH-42**. Investigate the incident and fix the approval flow while preserving approval limits, tenant isolation, and the audit trail.

Work through the exercise locally at your own pace. The tutorial gives you short explanations, copyable commands, expected results, and hints you can reveal when you need them. You'll need basic Git and terminal skills. A coding assistant is optional.

## Quick start

### 1. Install the tools

| Tool | What it does |
| --- | --- |
| [Git 2.40 or later](https://git-scm.com/install/) | Opens the starter checkout and tracks your changes on a separate branch. |
| [Bun 1.4.5](https://github.com/oven-sh/bun/releases/tag/bun-v1.4.5) | Installs pinned dependencies and runs the app and tests. |
| [Docker Compose v2](https://docs.docker.com/compose/install/) | Starts a local PostgreSQL database with synthetic data. |

Start Docker. Check that Bun reports version `1.4.5` and that Docker can reach its engine.

```sh
git --version
bun --version
docker compose version
docker info
```

### 2. Download the starter

Save **`starter.bundle`** and **`manifest.json`** from the same release in one folder. [Lab releases](https://github.com/glaucia86/grokbot-enterprise-engineering-workshop/releases)

Open a terminal in that folder.

```sh
git clone --branch workshop/starter --single-branch --no-tags ./starter.bundle procurement-hub-lab
cd procurement-hub-lab
git rev-parse HEAD
git rev-list --count HEAD
```

The SHA should match `starter.commit` in the manifest. The last command should print `1`. Once you've checked both, create your branch and remove the reference to the bundle file.

```sh
git switch -c fix/ph42-my-attempt
git remote remove origin
```

### 3. Run Procurement Hub

Copy the example environment file from inside the lab folder.

**Windows · PowerShell**

```powershell
Copy-Item .env.example .env
```

**macOS and Ubuntu · Bash or zsh**

```sh
cp .env.example .env
```

```sh
bun install --frozen-lockfile
bun run lab:bootstrap
bun run dev
```

Keep the server running. Open a second terminal in the same folder and check that the app and database are ready.

```sh
bun run lab:doctor
```

Look for `"status":"pass"` and `"healthStatus":200`. In the app, choose **Northstar Requester** to open the dashboard. [Open the local app](http://127.0.0.1:3000/home)

## Continue the exercise

| Step | What you'll do |
| --- | --- |
| **Investigate** | Read the incident and identify the budget rule that must hold during concurrent approvals. |
| **Fix** | Implement your change and use a regression test to check the state saved in the database. |
| **Verify** | Run the full check and confirm its result, the commit SHA, and the reports retained after cleanup. |
| **Record** | Draft a pull request that lets someone repeat your checks, then shut down the lab. |

Pick up at the investigation step in your preferred language. [English](https://glaucia86.github.io/procurement-hub-lab/en/#investigate) · [Português](https://glaucia86.github.io/procurement-hub-lab/pt-br/#investigate) · [Español](https://glaucia86.github.io/procurement-hub-lab/es/#investigate)

## Source and licenses

The app source, engineering specifications, and downloads live in the project repository. The starter has its own Git history so you can finish the exercise before consulting the reference implementation. [Procurement Hub source repository](https://github.com/glaucia86/grokbot-enterprise-engineering-workshop)

Created by Glaucia Lemos. Original code uses the MIT license, and original tutorial content uses CC BY 4.0. [Author](https://github.com/glaucia86) · [Code license](https://github.com/glaucia86/grokbot-enterprise-engineering-workshop/blob/main/LICENSE) · [Tutorial license](https://creativecommons.org/licenses/by/4.0/)
