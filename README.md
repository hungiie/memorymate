# IAT359_Final_Project

## App Concept and Problem Statement

Name of Application: MemoryMate 


Primary purpose: The application’s primary purpose is to assist older adults and senior citizens, specifically those with trouble with memory loss or dementia precursor symptoms, by providing features that help them remember everyday tasks or essential events, details, and information. 

Problem statement:  
It is a fact that everyone experiences forgetfulness, but for seniors, it can especially cause stress and confusion. This app will work as a memory helper, allowing users to use simple to-do lists, voice notes, calendar integration, and the ability to mark significant places using Google Maps, keep track of memories, and set reminders for important events.

## Target Audience

Primary users of the App: The primary users are in the age range of 60 years old and above and are more likely to experience mild cognitive decline. Also, it can be used for seniors who want a tool to organize their daily activities, people who help primary users, and anyone struggling with memorization difficulties can get help from this application. 

Needs of Target Audience: A simple and easy user interface, Reminder for daily tasks and events, access to information that they want to remember - such as family members and pets
Guidance for finding locations that are important for them.

How will the App address these Needs: Implementing a simple, larger font than usual + Straightforward interface with features to keep track of their daily tasks.


## Core Features and Functionalities

Authentication Module: Users will be required to create an account/log in when they access the application.

API Integration: Google calendar API will be implemented for users to sync important events coming up with reminder notification from it and display date.

Data Storage: For simple data using React Native’s AsyncStorage would  user preferences such as theme or font size, and temporary session information like whether the user has seen an onboarding screen. For complex data stored using a database, it would store photos and notes(names, etc.), using structured data - ex) This will be used to store user profiles, the to-do list items (including task details like due dates, priority, and completion status), Google Calendar events linked to the user, and custom markers for locations on Google Maps. 

Native Feature: Using microphone to record voice notes instead of regular notes which require typing as a native feature.

Google Map Integration: Google map would be used as a custom marker for important locations, in order for users to remember significant places and navigate easily when they experience difficulties in retrieving memories.

Key Technical Challenges: The key challenge would be providing a seamless authentication process and user flow that is significantly easy for senior users to navigate. Efficiently managing and storing the users’ data would be challenging when ensuring minimal confusion and easy retrieval.  Also, successfully implementing the third-party APIs, native features, and Google Maps integration seems to be another key challenge as we have not experienced these tasks. 



## App Architecture

### Component Hierarchy

Starting Page: This page is the first page the user sees when they enter. It has image and text components of the app's logo,name and slogan, login and sign up buttons.

Login Page: Has the component of button to go back, welcoming text, text input boxes to sign in, option to sign up if not.

Sign up Page: Has the component of button to go back, welcoming text and text input boxes.

Home Screen Page: Has a menu bar to navigate to other pages, displays to-do notes that have been created, the post has see more button to navigate to edit. Also has the button to create new tasks.

Adding New items(tasks) Page: Has the component to type in tasks, voice memo and save locations.

See more (To-do List)Page: Has date of today, can see and edit the tasks.

Google Calendar Page: Has calendar component, when clicking on the date, it shows saved notes.

Google Map Page: Map component with assign location to task button.


## Navigation Flow

Login/Sign up Screen: This screen will authenticate users by signing up/log in before entering the main dashboard.

Home Screen: This screen provides an overview of the to-do list, button for creating new to-do items, calendar, and a map feature.

To-Do List: Allows users to create and manage tasks, here voice memo is available, record/play back voice memos.

Google Maps Screen: Displays locations and allows users to assign the location in the to-do items.

Calendar Screen: Using google calendar, displaying dates and marked 


## Mockups

![Alt text](./Mockup_img/1.png)
![Alt text](./Mockup_img/2.png)

## User Flow

![Alt text](./Mockup_img/3.png)

## Development Timeline


### Week 1 Oct.22 - Oct.27
Submit Milestone 1 by Oct.22
Revise Milestone 1 if needed
Set up the project environment

### Week 2 Oct.28 - Nov.3
Develop the Authentication Module
Basic navigation flow using React Navigation to connect the login screen, home screen, and key features.
UI of homescreen 

### Week 3 Nov.4 - Nov.10
Build the To-Do List Component, allowing users to add tasks.
Integrate local storage for tasks using AsyncStorage.
Begin testing voice memo recording and playback functionality.

### Week 4 Nov.11 - Nov.17
Implement the full voice memo feature.
Work on task reminder notifications using local notifications ( if we decide to add the notification system in future)
Continue improving the UI and user experience (aesthetics of the interface).
Implement Google Calendar API integration
Integrate the Google Maps API

### Week 5 Nov.18 - Nov.24
Submit Milestone 2 by Nov.19
Complete API integrations 
Fully working demo

### Week 6 Nov.25 - Dec.1
Revise the code based on feedbacks we receive (fix any issues from user testing) 
User testing and UI/UX refinement

### Week 7 Dec.2 - Dec.3
Submit Milestone 3 by Dec.3
Prepare presentation


