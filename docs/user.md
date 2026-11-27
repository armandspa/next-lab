# User API Documentation

## Get All User

- Endpoint: `GET /api/users?limit=value&offser=value`

Response Success:

```json
{
    "data": [
        {
            "id": ,
            "nama": "",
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
