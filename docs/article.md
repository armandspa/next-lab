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
