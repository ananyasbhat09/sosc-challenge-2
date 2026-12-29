1. Which tool and model did you use?
   The tool I used OpenCode and model is DeepSeek V4.1 Flash 1214 free and the  model link is https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214

2. Which prompt helped you the most, and why?
   So the initial prompt I can say because it explained the OpenStart idea and the problem beginners face when contributing to the open source. And also I described the required features and     technology stack which I wanted to be installed in my application. And also I instructed the AI to inspect the project and explain the setup before the implementation. Like don't give, like don't build the project immediately. Just give step by step guidance so that I can understand move properly and also it to avoid complication. thus it helped me to get one proper direction for entire development session.

The prompt is:
```
I am building a project called OpenStart for my SOSC Recruitment Challenge 2.

The project is a beginner-friendly Open Source Contribution Guide.

The problem:
Beginners often don't know how to start contributing to GitHub repositories. They struggle to find README files, contribution guidelines, licenses and beginner-friendly issues.

Planned features:
1. Allow users to enter a public GitHub repository URL.
2. Check whether README.md, CONTRIBUTING.md and LICENSE files exist.
3. Find open issues labelled "good first issue".
4. Display the results in a clean dashboard.
5. Provide a simple checklist explaining how beginners can start contributing.

Technology:
- Next.js
- React
- JavaScript
- Tailwind CSS
- GitHub REST API

I am a beginner, so I want to understand the project.

For now, DO NOT build the entire application.

First:
1. Inspect the current project folder.
2. Explain how we should set up the Next.js project.
3. Recommend the required dependencies.
4. Give me the commands we need to run.
5. Explain what each command does.

Wait for my confirmation before making major changes.

Keep the code simple and organized. Do not add unnecessary features.
 ```

3. When was the AI wrong? How did you find out, and what did you do?
    I didn't encounter many major mistakes. But during testing with that Next.js repo, the application was showing wrong result that README.md was missing. But the repository contained the same README but in lowercase as readme.md. So before it compared the file names with exact capitalization.I asked AI to build feature-2, and told it to go through that and fix which is failing. So to be honest, After this AI only fixed it, tested again and told me about that.Then I tested the feature in browser before doing commit.

4. Which important decision did you make yourself, and why?
    I wanted the application focused on four main features as GitHub Link Checking, Repository File Checking, Finding Beginner-Friendly Issues, Contribution Checklist. I didn't want any unnecessary authentication and database functionality because it would make the application more complicated.It uses the GitHub REST API without requiring an API key or authentication token. But it is limited to 60 unauthenticated API requests per hour per IP address. I also wanted to Keep the checklist simple and beginner-friendly. the reason was to make the application easier to use by avoiding unnecessary complication.