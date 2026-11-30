# **Tally**  
## **Team Studious Planners | Team 011-5**  
[Live Application ](https://tally-kvun.onrender.com/ "https://tally-kvun.onrender.com/") 

**Application Description**  
Tally is a web-based coursework management application designed to help students organize assignments, track deadlines, prioritize tasks, and manage their academic workload in one place. Tally combines a dashboard, interactive calendar, course management, and a visual study path to make academic planning more manageable.  

**Features**  
- **Dashboard:** View upcoming assignments, courses, weekly workload, and completion progress.  
- **Interactive Calendar:** Create, edit, delete, and mark assignments as completed.  
- **Course Management:** Create and manage courses and their associated assignments.  
- **Study Path:** Visualize and sort assignments by due date, priority, name, or estimated completion time.  
- **Canvas Calendar Import:** Import assignments from `.ics` or `.ical` calendar files.  
- **Assignment Attachments:** Upload and access assignment-related files using S3-compatible storage.  
- **User Accounts:** Register, log in, and manage personal profile information.  
**Contributors**  
  
|  |  |  
| - | - |  
| **Team Member** |  **Primary Contribution** |  
| Arenas Rasul |  Calendar and assignment management |  
| Brendan Johnson |  Calendar imports, assignment deletion, and study path |  
| Farooq Ahmed |  Study path and assignment visualization |  
| Jennifer Alex |  Authentication, account management, and UI styling |  
| Rhea Rajashekhar |  Dashboard and workload tracking |  
| Burke Lowrey |  Course management |  
  
   
**Technology Stack**  
  
|  |  |  
| - | - |  
| **Component** |  **Technologies** |  
| Frontend |  HTML, CSS, JavaScript, Bootstrap, Handlebars |  
| Backend |  Node.js, Express.js |  
| Database |  PostgreSQL, pg-promise |  
| Authentication |  express-session, bcryptjs |  
| Calendar Import |  node-ical, Luxon, Multer |  
| File Storage |  Amazon S3, Silo (local S3-compatible storage), AWS SDK |  
| Testing |  Mocha, Chai, Chai HTTP |  
| Development Tools |  Docker, Docker Compose, Git, GitHub, Jira |  
| Deployment |  Render |  
  
   
**Prerequisites**  
Install the following software before running Tally locally:  
- [Docker Desktop or Docker Engine with the Docker Compose v2 plugin](https://www.docker.com/products/docker-desktop/ "https://www.docker.com/products/docker-desktop/")  
Ensure Docker is running. Node.js, PostgreSQL, and Silo are provided through Docker containers and do not need to be installed separately for this setup. An AWS account is not required for local development using Silo.

**Running the Application Locally**
  
**1. Clone the repository**  
```  
git clone https://github.com/arenas-r/Tally.git  
 cd Tally/ProjectSourceCode  
   
```  
All remaining Docker commands should be run from `ProjectSourceCode/`.  

**2. Configure the environment**  
Create a file named `.env` inside `ProjectSourceCode/` with the following settings:  
```  
POSTGRES_HOST=db  
 POSTGRES_PORT=5432  
 POSTGRES_DB=tally  
 POSTGRES_USER=tally  
 POSTGRES_PASSWORD=replace_with_local_database_password  
 SESSION_SECRET=replace_with_long_random_session_secret  
 PORT=3000  
   
```  
Replace the example password and session secret with your own local development values. Do not commit `.env` or any real credentials to GitHub. The Silo Compose configuration provides the local object storage settings automatically.  

**3. Start the application**  
```  
docker compose -f docker-compose.yaml -f compose.silo.yaml up  
   
```  
Docker Compose starts the PostgreSQL database, the local Silo object storage service, and the Node.js application. The database schema is initialized automatically on the first startup of a fresh database volume, and the application installs its Node.js dependencies before starting.  

**4. Open Tally**  
Visit [http://localhost:3000 in your browser. Register an account or log in to begin using the application.](http://localhost:3000 "http://localhost:3000")  

**5. Stop the application**  
```  
docker compose -f docker-compose.yaml -f compose.silo.yaml down  
   
```  
The database and object storage volumes are retained when the containers are stopped. Avoid adding `-v` unless you intend to delete the stored data.  

**Running the Tests**  
Tally uses Mocha, Chai, and Chai HTTP for unit and HTTP integration testing. The automated tests cover registration validation, database persistence, password hashing, and the welcome endpoint.  

**1. Configure the test environment**  
Create a separate `.env.test` file inside `ProjectSourceCode/`:  
```  
NODE_ENV=test  
 POSTGRES_HOST=db-test  
 POSTGRES_PORT=5432  
 POSTGRES_DB=tally_test  
 POSTGRES_USER=tally  
 POSTGRES_PASSWORD=replace_with_test_database_password  
 SESSION_SECRET=replace_with_test_session_secret  
   
```  
The test database name must end in `_test`. Use separate test credentials and do not commit this file.  

**2. Install test dependencies**  
```  
docker compose -p tally-tests -f docker-compose.test.yaml run --rm --no-deps tests npm ci  
   
```  

**3. Run the test suite**  
```  
docker compose -p tally-tests -f docker-compose.test.yaml up --abort-on-container-exit --exit-code-from tests  
   
```  

**4. Stop the test containers**  
```  
docker compose -p tally-tests -f docker-compose.test.yaml down  
   
```  

For more information about registration tests, see [Testing Documentation.](ProjectSourceCode/test/README.md "ProjectSourceCode/test/README.md") [For manual user acceptance testing, see the UAT Plan.](MilestoneSubmissions/uat-plan.md "MilestoneSubmissions/uat-plan.md")  
