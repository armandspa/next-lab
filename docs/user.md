# User API Documentation

## Get All User

- Endpoint: `GET /api/users?limit=value&offset=value`

Response Success:

```json
{
    "data": [
        {
            "id": ,
            "name": "",
            "username": "",
            "email": "",
            "date": ""
        }
    ]
}
```

## Get By ID

- Endpoint: `GET /api/users?id=id`

Response Success:

```json
{
    "data": [
        {
            "id": ,
            "name": "",
            "username": "",
            "email": "",
            "date": ""
        }
    ]
}
```

## Delete By ID

- Endpoint: `DELETE /api/users?id=id`

Response Success:

```json
{
    "data": {
        "id": ,
        "name": "",
        "username": "",
        "email": ""
    }
}
```

## Update User By ID

- Endpoint: `PATCH /api/users?id=id`

Request Body:

```json
{
    "name": ""
}
```

Response Seccess:

```json
{
    "data": {
        "id": ,
        "name": ""
    }
}
```
