# Employee Tracking App

Creates and retrieves a small list of employees on a locally hosted server.

## Installation

- Backend
  - `py -m venv .venv` to create a python environment
  - `source .venv/Scripts/activate` to start the environment
  - `py -m pip install -r requirements.txt` to install python requirements to the environment
  - `flask run` to start backend server
- Frontend
  - `npm i` to get dependencies for the front-end.
  - `npm run dev` in a different terminal to start frontend site

## Usage

- The current employees are listed on the site by default.
- You can add additional ones by submitting their name and position at the top.
- The only accepted positions are Lead and Associate, any others will default to Associate.
- Once submitted, you will then see the new employee propagate on the site.
