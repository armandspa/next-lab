# Getting Started

## Overview

```bash
# install dependencies
npm ci
```

.env

```.env
# mysql
DATABASE_URL="mysql://<user>:<password>@localhost:3306/<database>"
DATABASE_USER="<user>"
DATABASE_PASSWORD="<password>"
DATABASE_NAME="<database>"
DATABASE_HOST="localhost"
DATABASE_PORT=3306
# role
ROLE_ADMIN="admin"
# jwt
ACCESS_TOKEN_SECRET="rahasia"
ACCESS_TIMEOUT="20m"
```

```bash
# migrate database & generate
npx prisma migrate dev
npx prisma generate

# run the development server
npm run dev
# build server
npm run build
# run the production server
npm run start

```

- Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Api documentation

### Register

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

### Login

- Endpoint: `POST /api/users/login`

    Request Body:

    ```json
    {
        "email": "",
        "password": ""
    }
    ```

    Response Success:

    ```json
    {
        "data": {
        "accessToken": ""
        }
    }
    ```

### Implementation Authentication

Request Header:

```json
{
    "Authorization" : "" // refrash token
}
```

### Link List

#### Admin

- [x] `GET /api/users` - Get All [GO](docs/users.md)
- [x] `GET /api/users?id=id` - Get By ID
- [x] `DELETE /api/users?id=id` - Delete By ID

#### User

- [x] `PATCH /api/users` - Update
- [x] `POST /api/articles` - Post
  