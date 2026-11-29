# Article API Documentation

## Add Article

- Endpoint: `POST /api/articles`

Request Body:

```json
{
    "title": "",
    "content": ""
}
```

Response Success:

```json
{
    "data": {
        "id": ,
        "title": "",
        "content": "",
        "username": "",
        "date": "",
        "published": false
    }
}

```

## Get User's Articles

- Endpoint: `GET /api/articles`

Response Success:

```json
{
    "data": [
        {
            "id": ,
            "title": "",
            "date": "",
            "published": ,
            "username": ""
        },
        {
            "id": 2,
            "title": "",
            "date": "",
            "published": ,
            "username": ""
        },
        
    ]
}
```

## Update User's Articles

- Endpoint: `PATCH /api/articles?id=id`

Request Body:

```json
{
    "title": "",
    "content": ""
}
```

Response Success:

```json
{
    "data": {
        "id": ,
        "title": "",
        "content": "",
        "published": false,
        "date": "",
        "username": ""
    }
}
```

## Delete user's Article

- Endpoint: `DELETE /api/articles?id=id`

Response Success:

```json
{
    "data": {
        "id": ,
        "username": "",
        "title": ""
    }
}
```
