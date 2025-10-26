EcoConnect — Sustainable Solutions Hub
Overview

EcoConnect is a web-based platform designed to empower communities to report local sustainability issues, explore solutions, and contribute to achieving the United Nations Sustainable Development Goals (SDGs). The platform allows users to submit complaints, explore SDGs, share solutions, and leverage AI suggestions for innovative problem-solving.

Features

User Authentication: Login and registration system.

Report Issues: Submit complaints related to local sustainability problems, selecting the relevant SDG.

Explore SDGs: View all 17 SDGs and their solutions, with a focus on Quality Education (SDG4).

Solutions Hub: Submit and view community-generated solutions.

AI Assistance: Get AI-generated suggestions for problem-solving.

Interactive UI: Clean, responsive design with an eco-friendly theme.

Technologies Used

Frontend: HTML, CSS, JavaScript

Backend: Python Flask / Node.js (depending on implementation)

Database: MongoDB

APIs: Custom REST APIs for complaints and solutions

Libraries: Leaflet.js for location mapping

Project Structure
EcoConnect/
│
├─ templates/           # HTML templates
│   ├─ index.html
│   ├─ explore.html
│   ├─ login.html
│   ├─ signup.html
│   └─ report.html
│
├─ static/
│   ├─ css/
│   │   └─ styles.css
│   ├─ js/
│   │   └─ main.js
│   └─ images/
│
├─ app.py               # Flask application entry point
├─ server.js            # Node.js backend (if using Node)
├─ requirements.txt     # Python dependencies
└─ README.md

Installation

Clone the repository:

git clone https://github.com/yourusername/EcoConnect.git


Navigate to the project directory:

cd EcoConnect


Python Flask setup (if using Flask):

pip install -r requirements.txt
python app.py


Node.js setup (if using Node.js):

npm install
node server.js


Open your browser at http://localhost:5000 (Flask) or http://localhost:3000 (Node.js).

Usage

Login/Register: Create an account or log in to access features.

Report an Issue: Fill in the SDG, title, description, and location.

Explore SDGs: Learn about SDGs and view suggested solutions.

Submit Solutions: Share your ideas to solve local problems.

AI Suggestions: Click “Ask AI for Ideas” to get innovative solutions.

Screenshots

Login Page

Explore SDG Page

Report an Issue Form

Solutions Hub

(Add screenshots here for better visualization.)

Future Enhancements

Mobile-responsive design and mobile app version

Gamification for contributors

AI-powered solution ranking system

Dashboard for local authorities

Analytics and impact reports

Contributing

Contributions are welcome! Please:

Fork the repository

Create a new branch (git checkout -b feature-name)

Make changes and commit (git commit -m "Add feature")

Push to the branch (git push origin feature-name)

Create a pull request

License

This project is licensed under the MIT License.

Contact

Project Maintainer: Murakonda Kalyani , Kotikalapudi Gayatri , Sanaka Ajay Kumar , Prathipati Manikanta

Email: kalyani_murakonda@srmap.edu.in / kalyanimurakonda2006@gmail.com

GitHub: https://github.com/murakondakalyani/Eco-Freaks-Hack4impact