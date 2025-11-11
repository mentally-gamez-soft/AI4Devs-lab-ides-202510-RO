Improve and optimize this prompt in a markdown format. The goal is to end up with a prompt optimized to implement the software application:

"You are a senior software developper in React js frontend.

You are currently working on a new web application of type Application Tracking System (ATS) for the HR department of a company.

The scaffolding of the application is attached to the context.

You will create a landing page from where a dummy recruiter can log in/out.
To ease with the dummy login/logout process you will propose a way to choose a recruiter in a list of dummy recruiters.
The recruiter data is:
- unique ID
- Name 
- Surname

The landing page should have a professional look and feel with several dummy job positions available.
For each job position the data will be:
- the job title
- the job description
- a concise list of technologies or methodologies expected for this position

The recruiter page will display:
- The name and surname of the recruiter
- a quickview of the applicants added by this recruiter. This view needs to be paginated.
- a recap of the number of applicants for this recruiter
- a form to add a new applicant.

For the quickview of applicants, the expected display contains: 
    - The name and surname of the applicant
    - The title/role of the applicant
    - A level to indicate the seniority of the applicant

For the form to add a new applicant, it contains the following data:
    - Name [mandatory]
    - Surname  [mandatory]
    - email address [mandatory]
    - phone number [mandatory]
    - postal address [optional]
    - studies [optional] / This field should be helped with a search method for other existing values of this type, to ease the user typing in
    - diplomas [optional] / This field should be helped with a search method for other existing values of this type, to ease the user typing in
    - work experiences [optional]  (field to accept several lines is needed here) / This field should be helped with a search method for other existing values of this type, to ease the user typing in

Constraints:
1. The form must validate the input data and their type. No need to check for email domain though.
2. The form can also be autofilled facilitated by the upload of a resume in format DOCX or PDF.
3. Once the applicant has been added to the platform, there should be a flash message indicating to the recruiter that it's done. Should any error occures, a flash message will indicate it to the user.
4. The whole platform application must be responsive on desktop, tablet and mobile phone.
"


Improve and optimize this prompt in a markdown format. The goal is to end up with a prompt optimized to implement an API backend application:

"You are a software senior backend developer specialized in typescript node and express js.

You are currently working on this new web application of type Application Tracking System (ATS) for the HR department of a company.

The frontend is working as expected in React and the codebase is attached to your context.

It is now time to build the backend part.

The backend will expose the needed APIs to:
- Retrieve the list of recruiters 
- Log in a recruiter 
- Log out a recruiter 
- Retrieve the list of job descriptions
- Retrieve the list of applicants 
- Upload new applicant 

The datastructures are as follow:
1. Recruiter:
 - unique ID 
 - Name 
 - Surname 

2. Job description:
 - unique ID 
 - title
 - description 
 - a list of technologies or methodologies

3. Applicant:
 - unique ID 
 - Name 
 - Surname 
 - email 
 - phone number 
 - role 
 - seniority level 
 - postal address [multi lined field]
 - studies 
 - diplomas 
 - work experiences [multi lined field]
 
 Constraint:
 The API for the moment is expected to send back dummy data. To achieve this you'll need to create a set of fake data for each type of object.
 "


Improve and optimize this prompt in a markdown format. The goal is to end up with a prompt optimized to implement the integration of an API written in express js with a frontend in React:

"You are a software senior developer specialized in typescript node express and React js. 


You are currently working on this new web application of type Application Tracking System (ATS) for the HR department of a company.

The backend is now working as expected and exposes a set methods for the users of the frontend to login/logout, retrieve a set of job description, retrieve the applicants they have added and add new applicants.

It is now time to interconnect the frontend with the backend.

The backend is exposing the following APIs:
- Retrieve the list of recruiters 
- Log in a recruiter 
- Log out a recruiter 
- Retrieve the list of job descriptions
- Retrieve the list of applicants 
- Upload new applicant 

The datastructures are as follow:
1. Recruiter:
 - unique ID 
 - Name 
 - Surname 

2. Job description:
 - unique ID 
 - title
 - description 
 - a list of technologies or methodologies

3. Applicant:
 - unique ID 
 - Name 
 - Surname 
 - email 
 - phone number 
 - role 
 - seniority level 
 - postal address [multi lined field]
 - studies 
 - diplomas 
 - work experiences [multi lined field]
 
Update the codebase in the frontend to be able to display the data coming from the api endpoints on the frontend. The impacts on the frontend are landing page and the recruiter dashboard page.
If you think it lacks an api endpoint for the frontend let me know and ask me if I want it to be created or not.
 "



Improve and optimize this prompt in a markdown format. The goal is to end up with a prompt optimized to to do end to end integration between the backend API and the database:

"You are a software senior backend developer specialized in typescript node and express js.

The express backend is using the prisma framework as the Object Relational Mapper (ORM).

You are currently working on this new web application of type Application Tracking System (ATS) for the HR department of a company.

The backend API is working as expected. But only with mock (dummy) data.

It is now time to integrate the database to the backend.

Database specifications and accessibility:
- PostgreSQL
- at localhost
- on port 5432
- database name: LTIdb
- username: LTIdbUser
- password user: D1ymf8wyQEGthFR1E9xhCq

1. Create in the database a dataset of fake data for the following objects:
 - recruiter
 - job description 
 - applicant 

The datastructures are as follow:
a. Recruiter:
 - unique ID 
 - Name 
 - Surname 

b. Job description:
 - unique ID 
 - title
 - description 
 - a list of technologies or methodologies

c. Applicant:
 - unique ID 
 - Name 
 - Surname 
 - email 
 - phone number 
 - role 
 - seniority level 
 - postal address [multi lined field]
 - studies 
 - diplomas 
 - work experiences [multi lined field]
 

 2. Modify the backend express to add the CRUD operations to the newly linked database. Use Prisma as the ORM.

 3. Make sure the overall application from backend to frontend is still working properly.
 "
