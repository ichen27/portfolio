"""Render the public one-page resume with ReportLab. Run from the project root."""
from pathlib import Path
from os import environ

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import letter
from reportlab.lib.utils import simpleSplit
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas

fonts = Path(environ.get("RESUME_FONTS", "/System/Library/Fonts/Supplemental"))
for face, file in (("Regular", "Arial.ttf"), ("Bold", "Arial Bold.ttf")):
    pdfmetrics.registerFont(TTFont(face, fonts / file))

pdf = Canvas("public/resume.pdf", pagesize=letter, invariant=1)
pdf.setTitle("Ivan Chen | Software Engineering, AI and Product")
pdf.setAuthor("Ivan Chen")
pdf.setCreator("Ivan Chen")
ink = "#191f23"
accent = "#185843"
muted = "#42505a"
left, right, y = 36, 576, 743


def line(text, x=left, size=10, color=ink, face="Regular", url=None):
    width = pdfmetrics.stringWidth(text, face, size)
    assert x + width <= right + 0.01, text
    pdf.setFillColor(HexColor(color))
    pdf.setFont(face, size)
    pdf.drawString(x, y, text)
    if url:
        pdf.linkURL(url, (x, y - 3, x + width, y + size), relative=0)
    return x + width


def section(name):
    global y
    y -= 8
    x = line(name.upper(), size=10, color=accent, face="Bold")
    pdf.setStrokeColor(HexColor("#a3b7ae"))
    pdf.setLineWidth(0.5)
    pdf.line(x + 10, y + 3, right, y + 3)
    y -= 17


def entry(title, role, date, *bullets, url=None):
    global y
    x = line(title, size=10.8, face="Bold", color=accent if url else ink, url=url)
    x = line("  /  " + role, x, size=10.3)
    date_x = right - pdfmetrics.stringWidth(date, "Regular", 9.5)
    assert x < date_x - 5
    line(date, date_x, 9.5, muted)
    y -= 14
    for bullet in bullets:
        line("•", size=10, color=accent)
        for row in simpleSplit(bullet, "Regular", 10, right - left - 11):
            line(row, left + 11, 10)
            y -= 12.7
        y -= 1
    y -= 5


line("Ivan Chen", size=25, face="Bold")
line("Syracuse University  /  B.S. Computer Science, expected May 2027", 262, 10.4, muted)
y -= 18
x = left
for label in ("ivanzhchen@gmail.com", "ivanzhchen.com", "github.com/ichen27", "linkedin.com/in/ivanzhchen"):
    prefix = "mailto:" if "@" in label else "https://"
    x = line(label, x, 10.1, accent, url=prefix + label) + 20
y -= 26
line("Cloudflare Global Intern Hackathon Winner  ·  2026", size=12, face="Bold", color=accent)
y -= 14
line("Co-built FlareNet, an emergency dispatch agent, on the winning team at an event with 240+ interns across five cities.", size=10)
y -= 14
section("Technical experience")
entry("Cloudflare", "Product Manager Intern", "May – Aug 2026",
      "Led the roadmap for internal AI tools. Built a shared data layer with a Model Context Protocol (MCP) interface so agents could query data across teams and use the results in multi-step workflows.",
      "Combined historical rates and language model analysis of account notes in a sales forecasting tool. Kept baseline estimates visible alongside reviewer changes.")
entry("Slice Consulting", "AI Project Manager", "Feb 2025 – Present",
      "Led development of Slice OS, an app launcher where consultants build tools with AI agents, preview changes and share apps across the firm. Built version history and role-based access for member apps.",
      "Built 23 agent tools across a versioned Markdown wiki and an interview scheduler. Designed approval steps for proposed emails and bookings and tested the scheduling flow with simulated replies.", url="https://ivanzhchen.com/work/slice-os/#demo")
entry("Handshake AI", "AI Coding Fellow", "Jan – Aug 2026",
      "Designed coding tasks, reference solutions and reproducible evaluations for reinforcement learning datasets. Earned a 98% code-quality rating across 80+ merge requests.",
      "Analyzed 85 attempts on 17 archived tasks and studied how changing the scope of evidence affected coding agents.")
entry("Advance Student Resource Systems", "Software Engineering Intern", "Oct 2025 – May 2026",
      "Built a full-stack reporting app with configurable survey metrics, trend visualizations and AI-generated insights. Worked with stakeholders to translate reporting needs into features.")
entry("Rebellion Research", "Quantitative Research Intern", "Aug – Oct 2025",
      "Built data pipelines for prices and SEC filings. Combined news with market features in a research agent that surfaced signals for human review.")
entry("TalkMeUp AI", "Software Engineering Intern", "May – Aug 2025",
      "Led six engineers in refactoring the platform for real-time AI interactions. Built a conversational agent with tool use, retrieval, memory and multi-step reasoning.")
section("Selected projects and research")
base = "https://github.com/ichen27/"
entry("Nightshift", "Coding agent harness", "Node.js, GitHub Actions",
      "Separated patch generation from merge decisions. Checked new regression tests against the original code, compared test counts and verified 115 tests across four suites. A supervised run opened a pull request for review.",
      url=base+"nightshift")
entry("Understudy", "Sim-to-real robotics", "Python, Isaac Lab, MuJoCo",
      "Trained a reinforcement learning policy with 4,096 parallel simulated arms and distilled it into vision policies with DAgger. A student lifted and held a ball in two of three recorded live-camera attempts on a physical arm.",
      url=base+"physical-ai-research")
entry("SwingScope", "Golf launch monitor for iPhone", "PyTorch, Swift, Core ML",
      "Fine-tuned a ball detector on 239,909 patches from 4,342 synthetic clips. In a separate study of 274 virtual-range shots with recorded spin, reduced mean carry error from 6.88 to 1.65 yards by fitting the flight model.",
      url=base+"golf-launch-monitor-ios")
entry("Mei.ai", "Restaurant voice agent", "TypeScript, PostgreSQL, Twilio",
      "Built a phone ordering workflow for my parents’ restaurant. Connected menu validation to a staff dashboard and published a runnable demo with scripted calls and sample kitchen tickets.",
      url=base+"mei.ai")
section("Technical skills")
for label, text in [
    ("Languages", "Python, TypeScript, JavaScript, SQL, Java, C, C++, Rust, Swift, Bash"),
    ("AI and data", "PyTorch, scikit-learn, OpenCV, Hugging Face, pandas, NumPy, LangChain, GraphRAG"),
    ("Engineering", "React, Next.js, PostgreSQL, Redis, AWS, Cloudflare, Docker, Kubernetes, GitHub Actions, Playwright")
]:
    line(label, size=9.6, face="Bold")
    line(text, left + 72, 9.6)
    y -= 13
print("Final baseline", y + 13)
assert y + 13 >= 28
pdf.showPage()
pdf.save()
