# Getting Started

## Overview
1. > npm ci
2. > create a file with name .env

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
3. > npx prisma migrate dev
4. > npx prisma generate
5. > run the server

```bash
# run the development server
npm run dev
# build server
npm run build
# run the production server
npm run start

```

6. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Api documentation

### Link List :

> ***USER***

- [x] `POST /api/users/register` - register  [GO](#)