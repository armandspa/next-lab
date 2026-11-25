# Getting Started

## Overview

- npm ci
- create a file with name .env

```.env
# mysql
DATABASE_URL="mysql://root:root@localhost:3306/db_test"
DATABASE_USER="root"
DATABASE_PASSWORD="root"
DATABASE_NAME="db_test"
DATABASE_HOST="localhost"
DATABASE_PORT=3306
# role
ROLE_ADMIN="admin"
# jwt
ACCESS_TOKEN_SECRET="rahasia"
ACCESS_TIMEOUT="20m"
```

- npx prisma migrate dev
- npx prisma generate
- run the server

```bash
# run the development server
npm run dev
# build server
npm run build
# run the production server
npm run start

```

- Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Api documentation

- Endpoint: `POST /api/users/register`

    Request Body:

    ```json
    {
        "name": "",
        "username": "",
        "email": "",
        "password": ""
    }
    ```

    Response Success:

    ```json
    {
        "id": "",
        "name": "",
        "username": "",
        "email": "",
        "date": ""
    }
    ```

### Link List

> **_USER_**

- [x] `POST /api/users/register` - register [GO](#)
