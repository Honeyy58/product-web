// Rule-based AI chatbot with portfolio-specific responses
// Replace with OpenAI API if you have an API key

const responses = {
  greetings: ['hi', 'hello', 'hey', 'howdy', 'greetings'],
  skills: ['skill', 'tech', 'technology', 'stack', 'know', 'language', 'framework'],
  projects: ['project', 'work', 'built', 'portfolio', 'made', 'app'],
  contact: ['contact', 'reach', 'email', 'hire', 'available', 'freelance'],
  experience: ['experience', 'years', 'worked', 'job', 'company'],
  education: ['education', 'study', 'degree', 'university', 'college', 'learn'],
  social: ['github', 'linkedin', 'twitter', 'social'],
  resume: ['resume', 'cv', 'download'],
};

const getBotResponse = (input) => {
  const lower = input.toLowerCase();

  if (responses.greetings.some(w => lower.includes(w))) {
    return "👋 Hey there! I'm Alex's AI assistant. I can tell you about Alex's skills, projects, experience, or how to get in touch. What would you like to know?";
  }
  if (responses.skills.some(w => lower.includes(w))) {
    return "💻 Alex is skilled in **React, Node.js, TypeScript, Python, MongoDB, PostgreSQL, AWS, Docker, GraphQL**, and more. Always learning cutting-edge technologies!";
  }
  if (responses.projects.some(w => lower.includes(w))) {
    return "🚀 Alex has built full-stack web apps, mobile apps, and AI-powered tools. Check out the **Projects** section above to see demos with live links and GitHub repos!";
  }
  if (responses.contact.some(w => lower.includes(w))) {
    return "📬 You can reach Alex via the **Contact Form** below, or directly at **alex@alexdev.io**. Currently open to exciting opportunities and freelance projects!";
  }
  if (responses.experience.some(w => lower.includes(w))) {
    return "🏢 Alex has 3+ years of experience in full-stack development, working with startups and product companies. See the **Experience** section for details.";
  }
  if (responses.education.some(w => lower.includes(w))) {
    return "🎓 Alex holds a B.Tech in Computer Science and has completed multiple online certifications in cloud, AI, and web development.";
  }
  if (responses.social.some(w => lower.includes(w))) {
    return "🔗 Find Alex on:\n• **GitHub** – github.com/alexdev\n• **LinkedIn** – linkedin.com/in/alexdev\n• **Twitter** – @alexdev_io";
  }
  if (responses.resume.some(w => lower.includes(w))) {
    return "📄 You can download Alex's latest resume using the **Download Resume** button in the Hero section at the top of the page!";
  }
  return "🤔 Interesting question! I can tell you about Alex's skills, projects, experience, education, or how to contact him. What would you like to know?";
};

exports.chat = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: 'Message is required' });

    // Try OpenAI if key is available
    if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here') {
      try {
        const OpenAI = require('openai');
        const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
        const completion = await openai.chat.completions.create({
          model: 'gpt-3.5-turbo',
          messages: [
            { role: 'system', content: 'You are a helpful AI assistant for Alex Developer\'s portfolio website. Alex is a Full Stack Developer skilled in React, Node.js, MongoDB, TypeScript, Python, AWS, and more. Be friendly, concise, and professional.' },
            { role: 'user', content: message },
          ],
          max_tokens: 200,
          temperature: 0.7,
        });
        const reply = completion.choices[0].message.content;
        return res.json({ reply, source: 'openai' });
      } catch (aiErr) {
        console.warn('OpenAI failed, falling back to rule-based:', aiErr.message);
      }
    }

    const reply = getBotResponse(message);
    res.json({ reply, source: 'rule-based' });
  } catch (err) {
    res.status(500).json({ error: 'Chatbot error' });
  }
};
