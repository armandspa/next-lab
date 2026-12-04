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
ROLE_ADMIN="ADMIN"
# jwt
ACCESS_TOKEN_SECRET="secret"
ACCESS_TIMEOUT="20m"
```

```bash
# migrate database & generate
npx prisma migrate dev
npx prisma generate
# create user admin
npx prisma db seed # default email: admin@example.com password: admin

# run the development server
npm run dev
# build server
npm run build
# uninstall devDependencies
npm prune --omit=dev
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
    "data": {
        "id": ,
        "username": "",
        "name": "",
        "email": "",
        "date": ""
    }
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
        "access_token": ""
    }
}
```

### Implementation Authentication

Request Header:

```json
{
    "Authorization": ""
}
```

### Link List

#### Admin

- [x] `GET /api/users?limit=value&offset=value` - get All [GO](docs/user.md#get-all-user)
- [x] `GET /api/users?id=id` - get by ID [GO](docs/user.md#get-by-id)
- [x] `DELETE /api/users?id=id` - delete by ID  [GO](docs/user.md#delete-by-id)

#### User

- [x] `PATCH /api/user` - update user [GO](docs/user.md#update-user)
- [x] `POST /api/articles` - add user's article [GO](docs/article.md#add-article)
- [x] `GET /api/articles` - get user's articles [GO](docs/article.md#get-user's-articles)
- [x] `PATCH /api/articles?id=di` - update user's article [GO](docs/article.md#update-user's-articles)
- [x] `DELETE /api/article?id=id` - delete user's article [GO](docs/article.md#delete-user's-articles)

#### Public

- [x] `GET /api/articles?limit=value&offset=value` - get All articles [GO](docs/article.md#get-all-articles)
- [x] `GET /api/articles?id=id` - get by id  [GO](docs/article.md#get-by-id)
