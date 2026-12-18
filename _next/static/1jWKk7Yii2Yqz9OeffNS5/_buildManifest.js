self.__BUILD_MANIFEST = {
  "__rewrites": {
    "afterFiles": [
      {
        "source": "/",
        "destination": "/ar"
      },
      {
        "source": "/:path((?!en(?:/|$)|ar(?:/|$)|api/|_next/).+)",
        "destination": "/ar/:path"
      }
    ],
    "beforeFiles": [
      {
        "source": "/uploads/:path*"
      },
      {
        "source": "/:id([0-9]{1,9})",
        "destination": "/api/legacy/post/:id"
      },
      {
        "has": [
          {
            "type": "query",
            "key": "p",
            "value": "(?<p>[0-9]{1,9})"
          }
        ],
        "source": "/",
        "destination": "/api/legacy/post/:p"
      },
      {
        "has": [
          {
            "type": "query",
            "key": "page_id",
            "value": "(?<pg>[0-9]{1,9})"
          }
        ],
        "source": "/",
        "destination": "/api/legacy/page/:pg"
      },
      {
        "has": [
          {
            "type": "query",
            "key": "id",
            "value": "(?<i>.+)"
          }
        ],
        "source": "/activity.html",
        "destination": "/api/legacy/activities/:i"
      },
      {
        "has": [
          {
            "type": "query",
            "key": "id",
            "value": "(?<i>.+)"
          }
        ],
        "source": "/news-item.html",
        "destination": "/api/legacy/news/:i"
      },
      {
        "has": [
          {
            "type": "query",
            "key": "id",
            "value": "(?<i>.+)"
          }
        ],
        "source": "/article.html",
        "destination": "/api/legacy/articles/:i"
      }
    ],
    "fallback": []
  },
  "sortedPages": [
    "/_app",
    "/_error"
  ]
};self.__BUILD_MANIFEST_CB && self.__BUILD_MANIFEST_CB()