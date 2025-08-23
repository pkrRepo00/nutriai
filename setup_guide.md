
# 🚀 NutriAI Deployment Guide: Go Live with GitHub Pages

Welcome to the NutriAI deployment guide! This document will walk you through every step needed to take the NutriAI application from your local machine to a live website on the internet, hosted for free on GitHub Pages.

This guide is designed for beginners, so don't worry if you're new to web deployment!

---

## ✅ 1. Prerequisites

Before we start, make sure you have the following tools installed and set up.

-   **Git**: A version control system for tracking code changes. [Download Git](https://git-scm.com/downloads).
-   **Node.js & npm**: Node.js is a JavaScript runtime, and npm is its package manager. We'll use `npx` (which comes with npm) to run a local server. [Download Node.js & npm](https://nodejs.org/).
-   **GitHub Account**: You'll need a free account on GitHub to host your project. [Sign up for GitHub](https://github.com/join).
-   **Code Editor**: A code editor like [VS Code](https://code.visualstudio.com/) is highly recommended.

---

## 💻 2. Getting the Code

First, you need to get the NutriAI project code onto your local machine.

### Clone the Repository
Open your terminal or command prompt and run the following command. This will download a copy of the project into a new folder called `nutriai-app`.

```bash
git clone <repository_url> nutriai-app
```
*(Replace `<repository_url>` with the actual URL of the NutriAI Git repository.)*

### Navigate into the Project Directory
Once cloned, move into the project folder:
```bash
cd nutriai-app
```

---

## 🏃 3. Running the App Locally

The NutriAI app is built as a static site, meaning it doesn't require a complex build step. You can view it directly in your browser, but it's best to use a local server to avoid potential issues.

1.  **Start a Local Server**: In your terminal (from within the `nutriai-app` directory), run the following command:
    ```bash
    npx serve
    ```
2.  **View the App**: The terminal will give you a local address, usually `http://localhost:3000`. Open this URL in your web browser to see the NutriAI app running!

> **💡 Tip:** To stop the local server, go back to your terminal and press `Ctrl + C`.

---

## 📦 4. Preparing for Production

Great news! Because NutriAI is a static application with a modern setup (using import maps), **no build step is necessary**. The files are already optimized and ready for deployment.

---

## ☁️ 5. Deploying to GitHub

Now, let's get your app online!

### Step 5.1: Create a New GitHub Repository

1.  Go to [GitHub](https://github.com) and log in.
2.  Click the **`+`** icon in the top-right corner and select **"New repository"**.
3.  Give your repository a name (e.g., `my-nutriai-app`).
4.  Make sure it's set to **Public**. GitHub Pages for free accounts requires the repository to be public.
5.  Click **"Create repository"**.

### Step 5.2: Push Your Code to the New Repository

1.  **Initialize Git**: Back in your terminal (inside the `nutriai-app` folder), initialize a new Git repository.
    ```bash
    git init -b main
    ```

2.  **Add and Commit Files**: Stage all the project files and create your first commit.
    ```bash
    git add .
    git commit -m "Initial commit: Add NutriAI application files"
    ```

3.  **Link to Your GitHub Repo**: Connect your local repository to the one you just created on GitHub. Copy the commands from your new repository's page (under "…or push an existing repository from the command line"). It will look like this:
    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
    ```
    *(Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` accordingly.)*

4.  **Push Your Code**: Upload your committed files to GitHub.
    ```bash
    git push -u origin main
    ```

### Step 5.3: Enable GitHub Pages

This is the final step to make your site live!

1.  On your GitHub repository page, click the **"Settings"** tab.
2.  In the left sidebar, click on **"Pages"**.
3.  Under the "Build and deployment" section, for the **"Source"**, select **"Deploy from a branch"**.
4.  Under **"Branch"**, select `main` and keep the folder as `/ (root)`.
5.  Click **"Save"**.

---

## 🎉 6. Your App is Live!

GitHub will now build and deploy your site. This might take a few minutes.

-   You can monitor the progress in the **"Actions"** tab of your repository.
-   Once it's done, go back to **Settings > Pages**. The URL for your live site (e.g., `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`) will be displayed at the top of the page.

**Congratulations! Your NutriAI application is now live on the internet!**

---

## 🔧 7. Troubleshooting Common Issues

-   **404 Not Found**: This usually means GitHub Pages hasn't finished deploying, or there's a typo in the URL. Double-check the URL in your repository's Pages settings and wait a few more minutes.
-   **Blank White Page**: This often indicates a JavaScript error. Open the browser's developer tools (`F12` or `Ctrl+Shift+I`), check the **Console** tab for any red error messages, and debug from there.
-   **Changes Not Appearing**: If you pushed an update and don't see it, try clearing your browser's cache (`Ctrl+Shift+R` or `Cmd+Shift+R`).

---

## 🔄 8. Best Practices for Updates

Updating your live app is simple.

1.  Make your desired code changes on your local machine.
2.  Test them locally using `npx serve`.
3.  Commit and push your changes to GitHub:
    ```bash
    git add .
    git commit -m "feat: Add new feature" # Or a descriptive message
    git push origin main
    ```
4.  GitHub Actions will automatically see the new push and redeploy your site. The update will be live in a few minutes!

---

## 📚 9. References

-   [Official GitHub Pages Documentation](https://docs.github.com/en/pages)
-   [React Official Website](https://react.dev/)
-   [Tailwind CSS Documentation](https://tailwindcss.com/docs)
-   [Google Gemini API Documentation](https://ai.google.dev/docs)
