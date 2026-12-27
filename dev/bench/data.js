window.BENCHMARK_DATA = {
  "lastUpdate": 1798361168783,
  "repoUrl": "https://github.com/vorner/arc-swap",
  "entries": {
    "Track benchmarks": [
      {
        "commit": {
          "author": {
            "name": "vorner",
            "username": "vorner"
          },
          "committer": {
            "name": "vorner",
            "username": "vorner"
          },
          "id": "18cacb53939503210e7598993eef6b87fc8834b2",
          "message": "Keep benchmarks in GH pages",
          "timestamp": "2021-01-02T19:13:52Z",
          "url": "https://github.com/vorner/arc-swap/pull/51/commits/18cacb53939503210e7598993eef6b87fc8834b2"
        },
        "date": 1609689524602,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 17,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 33,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 69,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 121,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 27,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 38,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 99,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 928,
            "range": "± 413",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 78,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 140,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 178,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 915,
            "range": "± 94",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "10355d69139fa26193de364012d1e5ca8614012d",
          "message": "Merge pull request #51 from vorner/keep-benchmarks\n\nKeep benchmarks in GH pages",
          "timestamp": "2021-01-03T17:27:54+01:00",
          "tree_id": "bf078b66a15959df8a86ab88f8a6b53d81bafa52",
          "url": "https://github.com/vorner/arc-swap/commit/10355d69139fa26193de364012d1e5ca8614012d"
        },
        "date": 1609691667321,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 18,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 29,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 59,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 105,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 28,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 46,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 101,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 900,
            "range": "± 284",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 102,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 150,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 209,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1085,
            "range": "± 111",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "64dcf40ad952d87f6f294f9170f272d95bd91f54",
          "message": "Merge pull request #50 from vorner/no-half-lock\n\nReplace the half-lock with helping strategy",
          "timestamp": "2021-01-03T18:01:06+01:00",
          "tree_id": "259ee9c1d6266df99362622b870419e1093cab23",
          "url": "https://github.com/vorner/arc-swap/commit/64dcf40ad952d87f6f294f9170f272d95bd91f54"
        },
        "date": 1609693754486,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 36,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 54,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 176,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 34,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 56,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 74,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1415,
            "range": "± 1387",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 117,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 190,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 227,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1388,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": true,
          "id": "0426a36d46ed9ea8473b8ea0b7e0250c958eb54a",
          "message": "Don't fail on slow benchmarks\n\nThese are often more noise than a problem, because they are on CI and we\nhave a lot of them.",
          "timestamp": "2021-01-03T18:22:03+01:00",
          "tree_id": "18a506380ae07625886cd64b876c89d300b7905f",
          "url": "https://github.com/vorner/arc-swap/commit/0426a36d46ed9ea8473b8ea0b7e0250c958eb54a"
        },
        "date": 1609694948652,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 35,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 54,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 176,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 30,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 57,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 79,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1675,
            "range": "± 512",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 97,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 162,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 219,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1050,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "vorner",
            "username": "vorner"
          },
          "committer": {
            "name": "vorner",
            "username": "vorner"
          },
          "id": "ae37017e3319215f5ba99e8e46ce414ba6c228e4",
          "message": "Allow mapping of dyn-access",
          "timestamp": "2021-04-29T06:43:37Z",
          "url": "https://github.com/vorner/arc-swap/pull/53/commits/ae37017e3319215f5ba99e8e46ce414ba6c228e4"
        },
        "date": 1621448861871,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 20,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 36,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 51,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 141,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 35,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 51,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 100,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 836,
            "range": "± 329",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 80,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 127,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 157,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1034,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "vorner",
            "username": "vorner"
          },
          "committer": {
            "name": "vorner",
            "username": "vorner"
          },
          "id": "fc733c404ba45ba60cd61734db313629a659c67e",
          "message": "Solve some lints",
          "timestamp": "2021-04-29T06:43:37Z",
          "url": "https://github.com/vorner/arc-swap/pull/54/commits/fc733c404ba45ba60cd61734db313629a659c67e"
        },
        "date": 1621449912177,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 26,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 40,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 126,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 19,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 40,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 51,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1185,
            "range": "± 415",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 86,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 138,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 181,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1092,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6a58a01790ade363dd88dd84f93ca12b1563f739",
          "message": "Merge pull request #54 from vorner/warnings\n\nSolve some lints",
          "timestamp": "2021-05-19T20:54:39+02:00",
          "tree_id": "c664bd5abee00da29bf69e17485d1a9ff4fca44c",
          "url": "https://github.com/vorner/arc-swap/commit/6a58a01790ade363dd88dd84f93ca12b1563f739"
        },
        "date": 1621450960021,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 37,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 53,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 156,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 22,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 48,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 73,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 886,
            "range": "± 374",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 102,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 112,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 166,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1020,
            "range": "± 90",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "vorner",
            "username": "vorner"
          },
          "committer": {
            "name": "vorner",
            "username": "vorner"
          },
          "id": "f13cec6fcf1187080c6d7b7eeae5770070ff8bf3",
          "message": "Allow mapping of dyn-access",
          "timestamp": "2021-05-19T18:54:42Z",
          "url": "https://github.com/vorner/arc-swap/pull/53/commits/f13cec6fcf1187080c6d7b7eeae5770070ff8bf3"
        },
        "date": 1621451050676,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 20,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 35,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 54,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 154,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 23,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 52,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 85,
            "range": "± 71",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1300,
            "range": "± 638",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 85,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 130,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 166,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1085,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "376beed33d27a63416e1f468a538a71ec1add16f",
          "message": "Merge pull request #53 from vorner/dyn-access\n\nAllow mapping of dyn-access",
          "timestamp": "2021-05-19T21:35:05+02:00",
          "tree_id": "afa685fdf5be83630d46797af0a22c22416f090c",
          "url": "https://github.com/vorner/arc-swap/commit/376beed33d27a63416e1f468a538a71ec1add16f"
        },
        "date": 1621453286563,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 36,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 54,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 157,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 22,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 46,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 83,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1060,
            "range": "± 457",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 104,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 136,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 164,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1069,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "vorner",
            "username": "vorner"
          },
          "committer": {
            "name": "vorner",
            "username": "vorner"
          },
          "id": "12ed8ac1bd5cb6cc6adf5b97754ac94ef919fa5b",
          "message": "Don't leave threads running in tests",
          "timestamp": "2021-05-20T22:25:32Z",
          "url": "https://github.com/vorner/arc-swap/pull/55/commits/12ed8ac1bd5cb6cc6adf5b97754ac94ef919fa5b"
        },
        "date": 1621794271873,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 18,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 34,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 50,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 143,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 31,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 58,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 71,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1341,
            "range": "± 476",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 93,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 148,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 164,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1074,
            "range": "± 93",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c914b2866922a18d020281d4a84cff934db1bf49",
          "message": "Merge pull request #55 from vorner/dont-leave-threads\n\nDon't leave threads running in tests",
          "timestamp": "2021-05-23T20:40:43+02:00",
          "tree_id": "98bbcef1f0829b63b315c1d12799bc1cd15b40ac",
          "url": "https://github.com/vorner/arc-swap/commit/c914b2866922a18d020281d4a84cff934db1bf49"
        },
        "date": 1621795609978,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 23,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 40,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 60,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 176,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 36,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 60,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 87,
            "range": "± 64",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1049,
            "range": "± 415",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 91,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 144,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 178,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1143,
            "range": "± 243",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": true,
          "id": "e9ab72693098bedb37603b3ecfbb01287f89ce02",
          "message": "Changelog",
          "timestamp": "2021-05-23T20:42:23+02:00",
          "tree_id": "adcaddc0011bf31ae95c93cd38a3ea2e56621472",
          "url": "https://github.com/vorner/arc-swap/commit/e9ab72693098bedb37603b3ecfbb01287f89ce02"
        },
        "date": 1621795685990,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 34,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 50,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 149,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 25,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 63,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 73,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1374,
            "range": "± 409",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 84,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 109,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 156,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1133,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "vorner",
            "username": "vorner"
          },
          "committer": {
            "name": "vorner",
            "username": "vorner"
          },
          "id": "0080968b798f6f8c79a1c64705f9a471c9adcbb1",
          "message": "Cache doc example added",
          "timestamp": "2021-08-17T18:54:34Z",
          "url": "https://github.com/vorner/arc-swap/pull/58/commits/0080968b798f6f8c79a1c64705f9a471c9adcbb1"
        },
        "date": 1629658696519,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 36,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 53,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 160,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 28,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 65,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 75,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1018,
            "range": "± 361",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 85,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 117,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 157,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1103,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "vorner",
            "username": "vorner"
          },
          "committer": {
            "name": "vorner",
            "username": "vorner"
          },
          "id": "b3d174774b159353a402c9c3940d46d62f5b88b4",
          "message": "Cache doc example added",
          "timestamp": "2021-08-17T18:54:34Z",
          "url": "https://github.com/vorner/arc-swap/pull/58/commits/b3d174774b159353a402c9c3940d46d62f5b88b4"
        },
        "date": 1629659287877,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 18,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 33,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 48,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 147,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 31,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 62,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 93,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 851,
            "range": "± 354",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 70,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 130,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 150,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1100,
            "range": "± 78",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "444eaef04bd4601964ffb1b97d446a3d2e6aec1f",
          "message": "Merge pull request #58 from vorner/cache-doc-thead-local\n\nCache doc example added",
          "timestamp": "2021-08-22T21:27:30+02:00",
          "tree_id": "85760053f66b18344d0b3b2e023a3e213669f943",
          "url": "https://github.com/vorner/arc-swap/commit/444eaef04bd4601964ffb1b97d446a3d2e6aec1f"
        },
        "date": 1629660953918,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 21,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 38,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 55,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 169,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 23,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 43,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 87,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1406,
            "range": "± 445",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 76,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 121,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 161,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1189,
            "range": "± 116",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": true,
          "id": "1484d8ca80b5bf55493d648ea04165f842e4e8f5",
          "message": "Version bump to 1.3.1",
          "timestamp": "2021-08-22T21:29:25+02:00",
          "tree_id": "e773486bbf4b8e5a11d11949894d81db6d95081d",
          "url": "https://github.com/vorner/arc-swap/commit/1484d8ca80b5bf55493d648ea04165f842e4e8f5"
        },
        "date": 1629661088228,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 22,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 35,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 54,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 172,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 22,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 48,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 100,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1126,
            "range": "± 623",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 134,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 194,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 208,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1331,
            "range": "± 624",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": true,
          "id": "d57e1ea6f7bb1ebe71535d5011db82197864bf95",
          "message": "Document that AsRef isn't for owned things\n\nConflicting trait implementations :-(\n\nCloses #61.",
          "timestamp": "2021-08-27T17:04:41+02:00",
          "tree_id": "a9e4daf616698e3e41f9b798ff7a20c15f19cecf",
          "url": "https://github.com/vorner/arc-swap/commit/d57e1ea6f7bb1ebe71535d5011db82197864bf95"
        },
        "date": 1630077202837,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 22,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 33,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 50,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 147,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 25,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 42,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 70,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1250,
            "range": "± 447",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 102,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 163,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 177,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1320,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": true,
          "id": "a87221bc2edb9d0aea1cddd30402330733b5893c",
          "message": "GH: Update codecov action",
          "timestamp": "2021-09-12T09:26:42+02:00",
          "tree_id": "544e5702a94b739714f025b6122ae507919ccb58",
          "url": "https://github.com/vorner/arc-swap/commit/a87221bc2edb9d0aea1cddd30402330733b5893c"
        },
        "date": 1631432015932,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 20,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 33,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 44,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 126,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 27,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 54,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 74,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1010,
            "range": "± 365",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 87,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 130,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 143,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 973,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "vorner",
            "username": "vorner"
          },
          "committer": {
            "name": "vorner",
            "username": "vorner"
          },
          "id": "3043a39d1de95f9355dedde50860f7f3d4c2ef3e",
          "message": "Const ArcSwapOption initialization",
          "timestamp": "2021-09-12T07:26:54Z",
          "url": "https://github.com/vorner/arc-swap/pull/63/commits/3043a39d1de95f9355dedde50860f7f3d4c2ef3e"
        },
        "date": 1631807629188,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 22,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 35,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 48,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 145,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 28,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 49,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 72,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1050,
            "range": "± 491",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 79,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 116,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 150,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1031,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "63bda3a59b855d88ad133f81889964c65b5acbc3",
          "message": "Merge pull request #63 from vorner/const-arc-swap-option\n\nConst ArcSwapOption initialization",
          "timestamp": "2021-09-17T11:57:28+02:00",
          "tree_id": "e456fd03a4517ae6319cd5b5895dc5d1890c379e",
          "url": "https://github.com/vorner/arc-swap/commit/63bda3a59b855d88ad133f81889964c65b5acbc3"
        },
        "date": 1631873019352,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 46,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 147,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 32,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 37,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 65,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 997,
            "range": "± 719",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 107,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 135,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 165,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1196,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a8a3ddf07ef36ef6ad086f1c095624130afcf052",
          "message": "Merge pull request #64 from Cyborus04/master\n\nFix typo in `ArcSwapOption::const_empty` documentation",
          "timestamp": "2021-09-19T12:17:53+02:00",
          "tree_id": "70688ae8d6bf7801695767a4efe555b485b10c26",
          "url": "https://github.com/vorner/arc-swap/commit/a8a3ddf07ef36ef6ad086f1c095624130afcf052"
        },
        "date": 1632046961264,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 46,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 144,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 32,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 30,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 68,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1382,
            "range": "± 1065",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 106,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 141,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 159,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1238,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": true,
          "id": "13e5e3f002dc51b3d938cd1e30db139e3fc96278",
          "message": "Tests on pull requests too",
          "timestamp": "2021-11-10T20:12:04+01:00",
          "tree_id": "51b139c3b919a0101ec0c1638941d903ae886c5d",
          "url": "https://github.com/vorner/arc-swap/commit/13e5e3f002dc51b3d938cd1e30db139e3fc96278"
        },
        "date": 1636572024054,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 18,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 34,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 55,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 156,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 26,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 39,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 76,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1141,
            "range": "± 404",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 77,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 101,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 145,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1071,
            "range": "± 71",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "bratsinot@gmail.com",
            "name": "Aleksander",
            "username": "BratSinot"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8d6b1fb599bf4b1fb9114291d6cace2beacbc46e",
          "message": "Add serialize / deserialize features. (#65)\n\nAdd serde support",
          "timestamp": "2021-11-13T20:44:33+01:00",
          "tree_id": "7daa2b959cd284c2657d27b6e950c16824e64bbe",
          "url": "https://github.com/vorner/arc-swap/commit/8d6b1fb599bf4b1fb9114291d6cace2beacbc46e"
        },
        "date": 1636833036179,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 21,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 39,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 49,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 145,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 34,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 58,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 68,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1101,
            "range": "± 486",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 89,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 126,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 158,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1113,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "vorner",
            "username": "vorner"
          },
          "committer": {
            "name": "vorner",
            "username": "vorner"
          },
          "id": "e411d788f9d5d4cfc20bb109f963312c1124b2c2",
          "message": "Release 1.5.0",
          "timestamp": "2021-11-14T02:35:26Z",
          "url": "https://github.com/vorner/arc-swap/pull/66/commits/e411d788f9d5d4cfc20bb109f963312c1124b2c2"
        },
        "date": 1636878876460,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 22,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 40,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 54,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 153,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 30,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 62,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 82,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1238,
            "range": "± 546",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 83,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 123,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 162,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1183,
            "range": "± 109",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7e16ca3f778e29b14f093a036f3ba39ee89b6b41",
          "message": "Merge pull request #66 from vorner/next\n\nRelease 1.5.0",
          "timestamp": "2021-11-15T18:41:56+01:00",
          "tree_id": "eaea8185b660ba3b26f2197ffe1b3ed33ceeb650",
          "url": "https://github.com/vorner/arc-swap/commit/7e16ca3f778e29b14f093a036f3ba39ee89b6b41"
        },
        "date": 1636998466516,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 20,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 36,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 53,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 149,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 31,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 62,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 58,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1290,
            "range": "± 582",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 83,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 111,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 148,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1107,
            "range": "± 80",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": true,
          "id": "f06b05123406a0acef420677f031a6df25af3d9f",
          "message": "Disable benchmarks on pull requests\n\nThere's some problem with permissions, needs to be investigated.. but\ndisabling until then.",
          "timestamp": "2021-12-19T16:26:43+01:00",
          "tree_id": "77677b5f9c9a4e70a8d639530aedae944aa7f89e",
          "url": "https://github.com/vorner/arc-swap/commit/f06b05123406a0acef420677f031a6df25af3d9f"
        },
        "date": 1639928130807,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 24,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 42,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 60,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 163,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 43,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 53,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 69,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1051,
            "range": "± 410",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 94,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 121,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 164,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1273,
            "range": "± 175",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "Jiahao_XU@outlook.com",
            "name": "Jiahao XU",
            "username": "NobodyXu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d82b9e14a51a047e4283447713ab83541a0eeaa4",
          "message": "Add thread sanitizer to test (#72)",
          "timestamp": "2021-12-20T11:36:06+01:00",
          "tree_id": "787e2a01c313e3e7176d57127242467901a3cc01",
          "url": "https://github.com/vorner/arc-swap/commit/d82b9e14a51a047e4283447713ab83541a0eeaa4"
        },
        "date": 1639996920135,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 20,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 34,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 44,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 141,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 29,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 48,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 54,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1057,
            "range": "± 363",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 77,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 115,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 146,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1067,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": true,
          "id": "cc90e97bf2284d183200a58b3b7658af43938fee",
          "message": "Merge branch 'master' of github.com:vorner/arc-swap",
          "timestamp": "2022-01-08T13:19:55+01:00",
          "tree_id": "c864274a4f9dc76c913d0cc60d48941fcd0dc284",
          "url": "https://github.com/vorner/arc-swap/commit/cc90e97bf2284d183200a58b3b7658af43938fee"
        },
        "date": 1641644846976,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 21,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 38,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 48,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 148,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 30,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 55,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 68,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 895,
            "range": "± 390",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 94,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 121,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 164,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1202,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": true,
          "id": "f7f192d1161d6451a277bad24494743f77d12173",
          "message": "Updates of devel deps",
          "timestamp": "2022-06-08T21:02:33+02:00",
          "tree_id": "16d23d7c5d32a2d8da727abd29b582571dc57131",
          "url": "https://github.com/vorner/arc-swap/commit/f7f192d1161d6451a277bad24494743f77d12173"
        },
        "date": 1654715479262,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 29,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 109,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 29,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 50,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 67,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 990,
            "range": "± 382",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 97,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 148,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 191,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1106,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": false,
          "id": "f4bbac353fcd8cf5912f6c3270d02322cfab2283",
          "message": "Releasing 1.5.1",
          "timestamp": "2022-07-30T15:14:33+02:00",
          "tree_id": "03a956d8f055bf6f52ec20d82bde38fa3fbb09d0",
          "url": "https://github.com/vorner/arc-swap/commit/f4bbac353fcd8cf5912f6c3270d02322cfab2283"
        },
        "date": 1659206926397,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 29,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 47,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 142,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 28,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 43,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 87,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 922,
            "range": "± 386",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 120,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 170,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 210,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1208,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7000e07135c55c4687724b13f323a2048cf1c6f3",
          "message": "Merge pull request #82 from atouchet/bdg\n\nUse SPDX license format and remove obsolete badges",
          "timestamp": "2022-12-06T08:43:35+01:00",
          "tree_id": "ffea23f80dfe717ee624bc9ef0c98509873b52ca",
          "url": "https://github.com/vorner/arc-swap/commit/7000e07135c55c4687724b13f323a2048cf1c6f3"
        },
        "date": 1670313059679,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 16,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 29,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 44,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 147,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 24,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 42,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 64,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1624,
            "range": "± 586",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 74,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 107,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 146,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 711,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": true,
          "id": "035ecbb7a88ec8eb21d9a23a6f60a1923f7643c8",
          "message": "Fix clippy",
          "timestamp": "2022-12-06T08:48:42+01:00",
          "tree_id": "5e1a275db9f21a4bb8b546d54deb8b713387d21e",
          "url": "https://github.com/vorner/arc-swap/commit/035ecbb7a88ec8eb21d9a23a6f60a1923f7643c8"
        },
        "date": 1670313368653,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 32,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 47,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 144,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 23,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 45,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 82,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1236,
            "range": "± 487",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 71,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 127,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 166,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1139,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": false,
          "id": "102bac92a72f46e86f2bc056c5da08b0070af8c0",
          "message": "Dep updates",
          "timestamp": "2022-12-25T10:08:35+01:00",
          "tree_id": "2491466f6ae43c2f34db6766a3f4fb24c08a5974",
          "url": "https://github.com/vorner/arc-swap/commit/102bac92a72f46e86f2bc056c5da08b0070af8c0"
        },
        "date": 1671959946319,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 32,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 52,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 158,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 28,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 40,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 64,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1437,
            "range": "± 533",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 55,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 96,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 131,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1592,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a41840be5a0dbc1468c847206c5219e93b255b4d",
          "message": "Merge pull request #85 from vorner/box-dyn\n\nBox dyn",
          "timestamp": "2022-12-25T11:44:40+01:00",
          "tree_id": "ef917d19dde9ea3b7a720d707616b68378da773a",
          "url": "https://github.com/vorner/arc-swap/commit/a41840be5a0dbc1468c847206c5219e93b255b4d"
        },
        "date": 1671965285954,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 32,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 51,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 158,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 22,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 41,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 87,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1252,
            "range": "± 712",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 49,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 98,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 129,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1393,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ca4b62f4208c2b9cbf559f561fa8be47e69a684d",
          "message": "Merge pull request #86 from vorner/ub-ref\n\nUB fixes",
          "timestamp": "2022-12-25T14:02:40+01:00",
          "tree_id": "8609c32bb2daae9f1668969075a76a3d732345de",
          "url": "https://github.com/vorner/arc-swap/commit/ca4b62f4208c2b9cbf559f561fa8be47e69a684d"
        },
        "date": 1671973593204,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 29,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 47,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 147,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 20,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 36,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 80,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1634,
            "range": "± 516",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 75,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 135,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 158,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 944,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "bratsinot@gmail.com",
            "name": "Aleksander",
            "username": "BratSinot"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "634dd8040c065fb0c3120ae79dc50289af7b4f9c",
          "message": "Use serde_test for unit test instead of serde_json. (#67)",
          "timestamp": "2022-12-25T14:13:41+01:00",
          "tree_id": "a8b6e8c45359fbb1d84c192a81654dc3993c49dc",
          "url": "https://github.com/vorner/arc-swap/commit/634dd8040c065fb0c3120ae79dc50289af7b4f9c"
        },
        "date": 1671974232556,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 18,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 32,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 47,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 153,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 25,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 37,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 81,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1564,
            "range": "± 663",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 70,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 104,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 153,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 849,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "81a56de7884fc93843cad46c12735cc06df0d6fc",
          "message": "Merge pull request #87 from vorner/future-proof-rc\n\nFuture-proof the Rc::as_ptr too",
          "timestamp": "2022-12-25T17:27:34+01:00",
          "tree_id": "89c93bcfe41b965024ec2c0f1e64422beb16f7a3",
          "url": "https://github.com/vorner/arc-swap/commit/81a56de7884fc93843cad46c12735cc06df0d6fc"
        },
        "date": 1671985869083,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 32,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 51,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 158,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 30,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 43,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 51,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1464,
            "range": "± 448",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 51,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 89,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 134,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1515,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": true,
          "id": "41e7e7df9492ba6f6e8d2910defc7d6edd327e95",
          "message": "Document the bug in two-layer option",
          "timestamp": "2022-12-26T09:24:30+01:00",
          "tree_id": "e737237a92209479dee4a295a67a7a09b84ae5be",
          "url": "https://github.com/vorner/arc-swap/commit/41e7e7df9492ba6f6e8d2910defc7d6edd327e95"
        },
        "date": 1672043243006,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 49,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 140,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 32,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 32,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 78,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1499,
            "range": "± 1350",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 76,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 129,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 169,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1005,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": true,
          "id": "2a62e2bf6916c9cc8fb3832abac95b9e3287b9ec",
          "message": "Version 1.6.0",
          "timestamp": "2022-12-31T19:38:41+01:00",
          "tree_id": "c9fc90efd83253f1deb05fa8ea39634f9b2ca6d0",
          "url": "https://github.com/vorner/arc-swap/commit/2a62e2bf6916c9cc8fb3832abac95b9e3287b9ec"
        },
        "date": 1672512129979,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 21,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 37,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 59,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 200,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 35,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 57,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 79,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 1187,
            "range": "± 586",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 77,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 115,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 169,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 913,
            "range": "± 85",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "20a5b1244a1ab5ef1278f82ff2c3a09dac3b544c",
          "message": "Merge pull request #95 from oriontvv/add-dependabot\n\nAdd dependabot",
          "timestamp": "2024-02-19T21:02:18+01:00",
          "tree_id": "de8f6deaf11968b1c91a9c2e1ad783cfd20260d0",
          "url": "https://github.com/vorner/arc-swap/commit/20a5b1244a1ab5ef1278f82ff2c3a09dac3b544c"
        },
        "date": 1708373226340,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 54,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 579,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 53,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 69,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 87,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 631,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": true,
          "id": "96583fe0c2e4f3167a517eb7ac94b9cd374434d8",
          "message": "Dep updates",
          "timestamp": "2024-02-20T08:22:22+01:00",
          "tree_id": "2d523d2c785b31e547720ee5a331a8576ba0bed7",
          "url": "https://github.com/vorner/arc-swap/commit/96583fe0c2e4f3167a517eb7ac94b9cd374434d8"
        },
        "date": 1708413979985,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 55,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 22,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 561,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 48,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 67,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 86,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 612,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": true,
          "id": "a6d4b0e4f929648494a615e609d30d2b6a0520e3",
          "message": "More dep updates",
          "timestamp": "2024-02-20T08:32:04+01:00",
          "tree_id": "57e0b182217ee4d5af959eec8fc66924afe1949b",
          "url": "https://github.com/vorner/arc-swap/commit/a6d4b0e4f929648494a615e609d30d2b6a0520e3"
        },
        "date": 1708414643718,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 511,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 50,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 72,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 88,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 559,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": true,
          "id": "facb8395a89fdf3b63637aa0f04acdd1e4dcb77e",
          "message": "Clippy warnings",
          "timestamp": "2024-02-20T20:41:28+01:00",
          "tree_id": "4907d66454c6d78f09c59ea1993a6591d17159fe",
          "url": "https://github.com/vorner/arc-swap/commit/facb8395a89fdf3b63637aa0f04acdd1e4dcb77e"
        },
        "date": 1708458332265,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 531,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 53,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 60,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 82,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 609,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c14a467d1f63b121d6f83ff5884cccacf4cf5943",
          "message": "Merge pull request #102 from vorner/dependabot/github_actions/actions/checkout-4\n\nBump actions/checkout from 2 to 4",
          "timestamp": "2024-02-23T16:42:16+01:00",
          "tree_id": "1d29011651924b7090848c15297c373d18bff6de",
          "url": "https://github.com/vorner/arc-swap/commit/c14a467d1f63b121d6f83ff5884cccacf4cf5943"
        },
        "date": 1708703376816,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 56,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 504,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 48,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 70,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 82,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 625,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1f0bc083d3ec347aeae0fb9e7a25b7e8bc1098ff",
          "message": "Merge pull request #99 from vorner/dependabot/github_actions/rhysd/github-action-benchmark-1.19.3\n\nBump rhysd/github-action-benchmark from 1.8.1 to 1.19.3",
          "timestamp": "2024-02-23T16:42:50+01:00",
          "tree_id": "6504ebae608fe2294bb3663054ff050d49748e16",
          "url": "https://github.com/vorner/arc-swap/commit/1f0bc083d3ec347aeae0fb9e7a25b7e8bc1098ff"
        },
        "date": 1708703411355,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 9,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 567,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 39,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 59,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 79,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 527,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "79c22b60c2afddf208646ede0deed94e513fa86c",
          "message": "Merge pull request #98 from vorner/dependabot/github_actions/actions/upload-artifact-4\n\nBump actions/upload-artifact from 2 to 4",
          "timestamp": "2024-02-23T16:43:24+01:00",
          "tree_id": "1bc738d32e2cb5beba65aa641fa8850461f8d220",
          "url": "https://github.com/vorner/arc-swap/commit/79c22b60c2afddf208646ede0deed94e513fa86c"
        },
        "date": 1708703684757,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 492,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 58,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 77,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 88,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 312,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "191993030dd7e926682d678789c3739fbf2e6f6b",
          "message": "Merge pull request #100 from vorner/dependabot/github_actions/actions/cache-4\n\nBump actions/cache from 2 to 4",
          "timestamp": "2024-02-23T16:43:45+01:00",
          "tree_id": "4cf6f5d0d6a8c2699abbe0069e559fd2883432ab",
          "url": "https://github.com/vorner/arc-swap/commit/191993030dd7e926682d678789c3739fbf2e6f6b"
        },
        "date": 1708704069455,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 492,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 56,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 74,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 86,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 489,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fa0c5cf13990bb346b00e6f84e7d353b61fe6b02",
          "message": "Merge pull request #96 from vorner/dependabot/github_actions/Swatinem/rust-cache-2\n\nBump Swatinem/rust-cache from 1 to 2",
          "timestamp": "2024-02-23T16:44:04+01:00",
          "tree_id": "391c24e166c5a8e31da42ec3d39d4807ed1a26c8",
          "url": "https://github.com/vorner/arc-swap/commit/fa0c5cf13990bb346b00e6f84e7d353b61fe6b02"
        },
        "date": 1708704091000,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 12,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 502,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 58,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 67,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 90,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 440,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": true,
          "id": "94f378993ad1a2ac3c73c0dd8fee70121ffd6d46",
          "message": "Dep updates",
          "timestamp": "2024-02-23T16:54:50+01:00",
          "tree_id": "b13aa0a0febabc2a46d3abc71fa3626136914201",
          "url": "https://github.com/vorner/arc-swap/commit/94f378993ad1a2ac3c73c0dd8fee70121ffd6d46"
        },
        "date": 1708704348561,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 529,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 49,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 72,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 88,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 607,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "alex@adnab.me",
            "name": "Alex Auvolat",
            "username": "Alexis211"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "229c7eeef9f4d5b5c664444a478f4aed6e71f18e",
          "message": "no_std support, more minimal and less intrusive version (#93)\n\n* Support building for no_std using nightly Rust compiler\r\n\r\n- Adds a new feature `experimental-thread-local` that enables building for no_std targets.\r\n  If this feature is not enabled, the crate is identical as before,\r\n  still allowing for compilation using Rust stable >= 1.38.0.\r\n\r\n- The `experimental-thread-local` feature makes use of experimental features `thread_local`\r\n  and `lazy_cell`, thus requiring a nightly Rust compiler.\r\n\r\n- Support for `std::sync::RwLock` is dropped in no_std builds.",
          "timestamp": "2024-03-03T13:48:46+01:00",
          "tree_id": "5d50c3f10873a883b15a1ee6ace0e50bf7bebf60",
          "url": "https://github.com/vorner/arc-swap/commit/229c7eeef9f4d5b5c664444a478f4aed6e71f18e"
        },
        "date": 1709470379568,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 53,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 595,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 51,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 66,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 86,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 615,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": true,
          "id": "0554cd01a81d4b2fdf2b74360fb1db0fc090e8c8",
          "message": "Release 1.7.0",
          "timestamp": "2024-03-03T14:00:45+01:00",
          "tree_id": "23e6cd494876423512048e570c64f3565771d640",
          "url": "https://github.com/vorner/arc-swap/commit/0554cd01a81d4b2fdf2b74360fb1db0fc090e8c8"
        },
        "date": 1709471241340,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 5,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 22,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 508,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 54,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 68,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 84,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 464,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "alex@adnab.me",
            "name": "Alex Auvolat",
            "username": "Alexis211"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2b11a84e5f9e0235125a4f38a5b4e3f8d61df36b",
          "message": "Fix feature list for docs.rs (#112)\n\nPreviously, docs.rs would try to build with all features, but we now\r\nhave exclusive features (internal-test-strategies vs.\r\nexperimental-thread-local) which breaks the build. This fixes the build\r\nby not documenting with the experimental-thread-local feature.",
          "timestamp": "2024-03-23T11:36:05+01:00",
          "tree_id": "6b81e132fe82bda30c8bc66262b5ef16454bff66",
          "url": "https://github.com/vorner/arc-swap/commit/2b11a84e5f9e0235125a4f38a5b4e3f8d61df36b"
        },
        "date": 1711190415523,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 22,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 522,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 48,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 66,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 85,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 532,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": true,
          "id": "ec5291f4206561f8ecb0f719e61d791cee8f060f",
          "message": "Release 1.7.1",
          "timestamp": "2024-03-23T11:39:57+01:00",
          "tree_id": "1f60e1dcbc4105e922e57431c0468b9de99c6ceb",
          "url": "https://github.com/vorner/arc-swap/commit/ec5291f4206561f8ecb0f719e61d791cee8f060f"
        },
        "date": 1711190656615,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 22,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 490,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 54,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 71,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 83,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 633,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "84bcacea2902d758cd9a7dbd7e4d47ddabbf391b",
          "message": "Merge pull request #115 from vorner/dependabot/github_actions/actions/checkout-4\n\nBump actions/checkout from 2 to 4",
          "timestamp": "2024-04-10T10:03:39+02:00",
          "tree_id": "66ca8ee0f1e4c0d9f69c8bbbdca08bce0fd433e1",
          "url": "https://github.com/vorner/arc-swap/commit/84bcacea2902d758cd9a7dbd7e4d47ddabbf391b"
        },
        "date": 1712736469595,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 549,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 49,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 52,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 87,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 593,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f7b8753ef8f88bdb6affce28594a4bf1d296db4c",
          "message": "Merge pull request #114 from vorner/dependabot/github_actions/Swatinem/rust-cache-2\n\nBump Swatinem/rust-cache from 1 to 2",
          "timestamp": "2024-04-10T14:45:12+02:00",
          "tree_id": "bf4d36358399e6c6fc805496088789462e36b9d4",
          "url": "https://github.com/vorner/arc-swap/commit/f7b8753ef8f88bdb6affce28594a4bf1d296db4c"
        },
        "date": 1712753321710,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 12,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 530,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 50,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 67,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 83,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 534,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ed7fcf5ea30f7b0b05d6c38cfc6823aeee776397",
          "message": "Merge pull request #122 from vorner/dependabot/cargo/parking_lot-0.12.2\n\nBump parking_lot from 0.12.1 to 0.12.2",
          "timestamp": "2024-05-17T19:33:38+02:00",
          "tree_id": "1722de72237d402632f8c3f1f54a0f00282ad6eb",
          "url": "https://github.com/vorner/arc-swap/commit/ed7fcf5ea30f7b0b05d6c38cfc6823aeee776397"
        },
        "date": 1715967472083,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 536,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 50,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 69,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 86,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 501,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a37dd7a619427870ba2e688ce972f89752dd254d",
          "message": "Merge pull request #121 from vorner/dependabot/cargo/serde-1.0.200\n\nBump serde from 1.0.197 to 1.0.200",
          "timestamp": "2024-05-17T19:44:04+02:00",
          "tree_id": "81b5cc8aceb56bacd6be93f277017edced978506",
          "url": "https://github.com/vorner/arc-swap/commit/a37dd7a619427870ba2e688ce972f89752dd254d"
        },
        "date": 1715968086873,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 52,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 8,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 544,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 50,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 57,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 83,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 581,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d1ba1d36f68ccb8cae1cfdee8d50ab6f925c1c93",
          "message": "Merge pull request #142 from vorner/dependabot/cargo/serde-1.0.214\n\nBump serde from 1.0.200 to 1.0.214",
          "timestamp": "2024-11-03T15:34:02+01:00",
          "tree_id": "6b4e4832dabe22b97964885863d05badad85ffc2",
          "url": "https://github.com/vorner/arc-swap/commit/d1ba1d36f68ccb8cae1cfdee8d50ab6f925c1c93"
        },
        "date": 1730644703991,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 52,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 579,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 45,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 71,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 78,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 409,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5cbe73fc0a132bca727ddc961f982f428953d5b5",
          "message": "Merge pull request #141 from vorner/dependabot/cargo/once_cell-1.20.2\n\nBump once_cell from 1.19.0 to 1.20.2",
          "timestamp": "2024-11-03T15:34:26+01:00",
          "tree_id": "95846218c79fce1bf5870bc9946f98562db7da0a",
          "url": "https://github.com/vorner/arc-swap/commit/5cbe73fc0a132bca727ddc961f982f428953d5b5"
        },
        "date": 1730644736346,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 504,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 53,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 71,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 77,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 356,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "498340717af8f0dfec5f389b0be579e36670e0b9",
          "message": "Merge pull request #140 from vorner/dependabot/github_actions/rhysd/github-action-benchmark-1.20.4\n\nBump rhysd/github-action-benchmark from 1.19.3 to 1.20.4",
          "timestamp": "2024-11-03T15:34:59+01:00",
          "tree_id": "e3a9e2b2fccdc49e1af422c43268863da69384ce",
          "url": "https://github.com/vorner/arc-swap/commit/498340717af8f0dfec5f389b0be579e36670e0b9"
        },
        "date": 1730644837997,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 51,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 622,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 47,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 70,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 82,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 342,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "80120ce9563280b8b3c7d3892e8cbaabb04a7a37",
          "message": "Merge pull request #135 from vorner/dependabot/cargo/serde_test-1.0.177\n\nBump serde_test from 1.0.176 to 1.0.177",
          "timestamp": "2024-11-03T16:12:52+01:00",
          "tree_id": "c595fa06588b38cfee50c2f9201128e0d2d0eaff",
          "url": "https://github.com/vorner/arc-swap/commit/80120ce9563280b8b3c7d3892e8cbaabb04a7a37"
        },
        "date": 1730647030010,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 55,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 528,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 49,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 71,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 80,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 288,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f2d9684f3e5182b25667352e01439d6dc75eabe1",
          "message": "Merge pull request #129 from vorner/dependabot/cargo/proptest-1.5.0\n\nBump proptest from 1.4.0 to 1.5.0",
          "timestamp": "2024-11-03T16:13:06+01:00",
          "tree_id": "91d8c4e2c538fe537bd5e2ab1f9bb5544fe0828d",
          "url": "https://github.com/vorner/arc-swap/commit/f2d9684f3e5182b25667352e01439d6dc75eabe1"
        },
        "date": 1730647087183,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 51,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 583,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 63,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 80,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 83,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 473,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b224bbcb46aef6e8b9329e7b82d197281fdc4e1a",
          "message": "Merge pull request #144 from vorner/dependabot/cargo/serde-1.0.215\n\nBump serde from 1.0.214 to 1.0.215",
          "timestamp": "2024-12-07T08:14:36+01:00",
          "tree_id": "1414b662d2cae42ab156bf844172fde0d9711c7a",
          "url": "https://github.com/vorner/arc-swap/commit/b224bbcb46aef6e8b9329e7b82d197281fdc4e1a"
        },
        "date": 1733555917273,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 54,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 509,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 57,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 79,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 77,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 279,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dc4dd80e098974d2718a1082b8047954ed363bc8",
          "message": "Merge pull request #143 from vorner/dependabot/github_actions/codecov/codecov-action-5.0.7\n\nBump codecov/codecov-action from 2.0.3 to 5.0.7",
          "timestamp": "2024-12-07T08:15:47+01:00",
          "tree_id": "0c7418433f6334adb5b7cd826b93bf2037846c48",
          "url": "https://github.com/vorner/arc-swap/commit/dc4dd80e098974d2718a1082b8047954ed363bc8"
        },
        "date": 1733555992159,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 56,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 11,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 22,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 622,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 58,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 79,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 79,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 419,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f5927e1b54013313004482d96018055d7689505d",
          "message": "Merge pull request #151 from vorner/dependabot/github_actions/codecov/codecov-action-5.3.1\n\nBump codecov/codecov-action from 5.0.7 to 5.3.1",
          "timestamp": "2025-02-22T10:33:29+01:00",
          "tree_id": "172cfa011fb79ed23b91d6d8479536047f5fb771",
          "url": "https://github.com/vorner/arc-swap/commit/f5927e1b54013313004482d96018055d7689505d"
        },
        "date": 1740217063364,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 52,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 510,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 50,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 76,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 80,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 332,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "06b2b89a3046eaeb6e05b86d99551a7040f19dc1",
          "message": "Merge pull request #149 from vorner/dependabot/cargo/itertools-0.14.0\n\nBump itertools from 0.12.1 to 0.14.0",
          "timestamp": "2025-02-22T10:34:05+01:00",
          "tree_id": "6b644c3c28fca8e5274c660d0946b5d6abb94ec6",
          "url": "https://github.com/vorner/arc-swap/commit/06b2b89a3046eaeb6e05b86d99551a7040f19dc1"
        },
        "date": 1740217249156,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 52,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 21,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 484,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 45,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 69,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 81,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 375,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "40a8ed866e237fd6f578a1d847b18040721e1400",
          "message": "Merge pull request #148 from vorner/dependabot/cargo/crossbeam-utils-0.8.21\n\nBump crossbeam-utils from 0.8.19 to 0.8.21",
          "timestamp": "2025-02-22T10:34:30+01:00",
          "tree_id": "8af3cd8276e02e8810a2ffabe4124234ffb88ee7",
          "url": "https://github.com/vorner/arc-swap/commit/40a8ed866e237fd6f578a1d847b18040721e1400"
        },
        "date": 1740217262870,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 52,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 22,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 569,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 44,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 70,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 78,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 336,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "37a437eca5f1265734fa673c7414733ed246ae3a",
          "message": "Merge pull request #147 from vorner/dependabot/cargo/proptest-1.6.0\n\nBump proptest from 1.5.0 to 1.6.0",
          "timestamp": "2025-02-22T10:35:03+01:00",
          "tree_id": "0075a050cbdc3a893219ab451228e91b74b2d8a8",
          "url": "https://github.com/vorner/arc-swap/commit/37a437eca5f1265734fa673c7414733ed246ae3a"
        },
        "date": 1740217304564,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 52,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 501,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 53,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 79,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 79,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 205,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "291c0b6c6f654479a2a6bb1eb48fc4f926a2594e",
          "message": "Merge pull request #146 from vorner/dependabot/cargo/serde-1.0.217\n\nBump serde from 1.0.215 to 1.0.217",
          "timestamp": "2025-02-22T10:35:49+01:00",
          "tree_id": "c7da3511b8751e884d37ad348f7c8ce5c0b12012",
          "url": "https://github.com/vorner/arc-swap/commit/291c0b6c6f654479a2a6bb1eb48fc4f926a2594e"
        },
        "date": 1740217382684,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 52,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 14,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 631,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 51,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 83,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 80,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 385,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bcee6ed44734d451c8531ca77af752070550cb87",
          "message": "Merge pull request #155 from daniel-noland/pr/daniel-noland/issue-150-confusing-docs\n\ndocs: Revise confusing wording in docs",
          "timestamp": "2025-03-22T07:35:48+01:00",
          "tree_id": "f95bc724dc82a4d462cfc630eca287de55d38875",
          "url": "https://github.com/vorner/arc-swap/commit/bcee6ed44734d451c8531ca77af752070550cb87"
        },
        "date": 1742625600107,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 54,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 9,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 534,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 48,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 75,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 78,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 337,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5535b6fac617dd4a1a3c3b89c724c2fab607a5e3",
          "message": "Merge pull request #154 from vorner/dependabot/cargo/once_cell-1.20.3\n\nBump once_cell from 1.20.2 to 1.20.3",
          "timestamp": "2025-03-22T07:38:40+01:00",
          "tree_id": "70f88b8be9548879123b91486ac5f5f37f949df9",
          "url": "https://github.com/vorner/arc-swap/commit/5535b6fac617dd4a1a3c3b89c724c2fab607a5e3"
        },
        "date": 1742625776267,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 535,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 49,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 75,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 79,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 446,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "df8791ae8572c0dafbe6f40be6b8d6ddcc2668b8",
          "message": "Merge pull request #153 from vorner/dependabot/cargo/serde-1.0.218\n\nBump serde from 1.0.217 to 1.0.218",
          "timestamp": "2025-03-22T07:38:57+01:00",
          "tree_id": "67b0fd4738a5e069ec58e3c6f10ef7b04452cb85",
          "url": "https://github.com/vorner/arc-swap/commit/df8791ae8572c0dafbe6f40be6b8d6ddcc2668b8"
        },
        "date": 1742625794859,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 52,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 10,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 564,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 50,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 74,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 79,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 347,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b12da9d783d27111d31afc77e70b07ce6acdf9f6",
          "message": "Merge pull request #152 from vorner/dependabot/github_actions/codecov/codecov-action-5.4.0\n\nBump codecov/codecov-action from 5.3.1 to 5.4.0",
          "timestamp": "2025-03-22T07:40:29+01:00",
          "tree_id": "7d819df8fd9d1a0ad8e7dba7669d3b0cf7bf8856",
          "url": "https://github.com/vorner/arc-swap/commit/b12da9d783d27111d31afc77e70b07ce6acdf9f6"
        },
        "date": 1742625868023,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 52,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 15,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 509,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 43,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 66,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 82,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 343,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f9ca5270f3c65215023f68aae48456254744464a",
          "message": "Merge pull request #158 from vorner/dependabot/cargo/serde-1.0.219\n\nBump serde from 1.0.218 to 1.0.219",
          "timestamp": "2025-04-19T16:55:03+02:00",
          "tree_id": "1a9329f680e4803d710318fdb69224b82e3d7ded",
          "url": "https://github.com/vorner/arc-swap/commit/f9ca5270f3c65215023f68aae48456254744464a"
        },
        "date": 1745074760815,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 52,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 22,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 572,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 49,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 76,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 81,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 390,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b2b595506b36f31f622f545010774c756866742c",
          "message": "Merge pull request #157 from vorner/dependabot/cargo/once_cell-1.21.3\n\nBump once_cell from 1.20.3 to 1.21.3",
          "timestamp": "2025-04-19T16:55:26+02:00",
          "tree_id": "24a9022aba59cae0ac4c24d87f1667ed54556b82",
          "url": "https://github.com/vorner/arc-swap/commit/b2b595506b36f31f622f545010774c756866742c"
        },
        "date": 1745074825856,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 51,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 496,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 43,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 73,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 78,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 322,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": true,
          "id": "021a34079ab3de9f54a5d02d663470bbef1baf12",
          "message": "Fix benchmark link",
          "timestamp": "2025-07-08T19:33:12+02:00",
          "tree_id": "8c32f4899688a98e0a71f82d553036fccc0481d3",
          "url": "https://github.com/vorner/arc-swap/commit/021a34079ab3de9f54a5d02d663470bbef1baf12"
        },
        "date": 1751996272835,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 51,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 514,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 50,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 73,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 82,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 447,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e4e70553f035fa01c9e2e4fa1c60c2e2d6887241",
          "message": "Merge pull request #160 from vorner/dependabot/cargo/parking_lot-0.12.4\n\nBump parking_lot from 0.12.2 to 0.12.4",
          "timestamp": "2025-07-08T20:12:25+02:00",
          "tree_id": "6db1d089f3dc9668fd84c624d897d04a9a3cd5b7",
          "url": "https://github.com/vorner/arc-swap/commit/e4e70553f035fa01c9e2e4fa1c60c2e2d6887241"
        },
        "date": 1751998566398,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 51,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 509,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 47,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 65,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 83,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 560,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a74b9960a603c0ace90de3695f7a3d6d200ae443",
          "message": "Merge pull request #162 from vorner/dependabot/cargo/num_cpus-1.17.0\n\nBump num_cpus from 1.16.0 to 1.17.0",
          "timestamp": "2025-07-08T20:13:34+02:00",
          "tree_id": "d85c91bd6de45b6211d93ea51ddb43e0617595a3",
          "url": "https://github.com/vorner/arc-swap/commit/a74b9960a603c0ace90de3695f7a3d6d200ae443"
        },
        "date": 1751998633476,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 51,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 498,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 51,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 73,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 83,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 506,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "72e73371d608bd9c10ad9017c393c8e69b2fbef2",
          "message": "Merge pull request #163 from vorner/dependabot/github_actions/codecov/codecov-action-5.4.3\n\nBump codecov/codecov-action from 5.4.0 to 5.4.3",
          "timestamp": "2025-07-08T20:14:45+02:00",
          "tree_id": "8432133a98f1a8088725ea2a01432da8906aada3",
          "url": "https://github.com/vorner/arc-swap/commit/72e73371d608bd9c10ad9017c393c8e69b2fbef2"
        },
        "date": 1751998741562,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 51,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 517,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 57,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 77,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 86,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 348,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "99e8b01ece0eabb972fe6ec0e123cc711637d8d5",
          "message": "Merge pull request #166 from vorner/dependabot/cargo/proptest-1.7.0\n\nBump proptest from 1.6.0 to 1.7.0",
          "timestamp": "2025-07-08T20:32:45+02:00",
          "tree_id": "93332ca38456256ae30b63ea71c722a229a72d68",
          "url": "https://github.com/vorner/arc-swap/commit/99e8b01ece0eabb972fe6ec0e123cc711637d8d5"
        },
        "date": 1751999804548,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 537,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 42,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 66,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 82,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 273,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "43a7a73077ee977a0a74abe2982fc39d0b15ae49",
          "message": "Merge pull request #161 from vorner/dependabot/cargo/criterion-0.6.0\n\nBump criterion from 0.5.1 to 0.6.0",
          "timestamp": "2025-07-08T20:32:53+02:00",
          "tree_id": "257145aca4df782f4ecb832c21624e1dcf30c2fa",
          "url": "https://github.com/vorner/arc-swap/commit/43a7a73077ee977a0a74abe2982fc39d0b15ae49"
        },
        "date": 1751999859669,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 548,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 55,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 80,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 82,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 370,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fd768563b641873b134b56647935e1a7189ca49c",
          "message": "Merge pull request #167 from vorner/dependabot/cargo/criterion-0.7.0\n\nBump criterion from 0.6.0 to 0.7.0",
          "timestamp": "2025-08-03T19:52:37+02:00",
          "tree_id": "280727849abe9fadbddb08bdb103d730ce8d4776",
          "url": "https://github.com/vorner/arc-swap/commit/fd768563b641873b134b56647935e1a7189ca49c"
        },
        "date": 1754243803830,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 52,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 490,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 50,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 71,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 78,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 370,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c35bce33e599af3b1826cae9b1ad7775b57906d0",
          "message": "Merge pull request #169 from vorner/dependabot/github_actions/actions/checkout-5\n\nBump actions/checkout from 4 to 5",
          "timestamp": "2025-09-14T14:17:47+02:00",
          "tree_id": "08ea2a08753840d4778e2990aba8dfd35cdeaeb6",
          "url": "https://github.com/vorner/arc-swap/commit/c35bce33e599af3b1826cae9b1ad7775b57906d0"
        },
        "date": 1757852516055,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 52,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 507,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 49,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 79,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 81,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 414,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8e480958deb43591cc5a348949409b6ba3a516f4",
          "message": "Merge pull request #178 from wyrapeseed/master\n\nchore: fix some minor issues in the comments",
          "timestamp": "2025-10-26T15:57:03+01:00",
          "tree_id": "8d157470de20739e76a7c1b53e3deba7d0692362",
          "url": "https://github.com/vorner/arc-swap/commit/8e480958deb43591cc5a348949409b6ba3a516f4"
        },
        "date": 1761490874125,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 25,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 116,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 25,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 77,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 950,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 46,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 76,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 111,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 1052,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "751dbf9314fb6cbc57ecfcc542b668d35d139fe4",
          "message": "Merge pull request #180 from vorner/dependabot/cargo/proptest-1.9.0\n\nBump proptest from 1.7.0 to 1.9.0",
          "timestamp": "2025-12-12T14:49:38+01:00",
          "tree_id": "fb6c9b9e646aa28b6c7057c66969026aa6a16094",
          "url": "https://github.com/vorner/arc-swap/commit/751dbf9314fb6cbc57ecfcc542b668d35d139fe4"
        },
        "date": 1765547628631,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 39,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 544,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 43,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 61,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 82,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 350,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "df73f9644052a36cfb493c22d3790a54d13fdecf",
          "message": "Merge pull request #181 from vorner/dependabot/cargo/parking_lot-0.12.5\n\nBump parking_lot from 0.12.4 to 0.12.5",
          "timestamp": "2025-12-12T14:49:56+01:00",
          "tree_id": "123cd4470eaa1fa5b1e98371decff7d47cbab52f",
          "url": "https://github.com/vorner/arc-swap/commit/df73f9644052a36cfb493c22d3790a54d13fdecf"
        },
        "date": 1765547670160,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 39,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 584,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 44,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 66,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 81,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 453,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1f9b221da9907d690ff10a119c7d0155e99d09cb",
          "message": "Merge pull request #186 from nbdd0121/prov\n\nFix fast load when allocation is reused",
          "timestamp": "2025-12-21T15:04:57+01:00",
          "tree_id": "b10cabb0fd066b714ede93cc09e3929efe19df87",
          "url": "https://github.com/vorner/arc-swap/commit/1f9b221da9907d690ff10a119c7d0155e99d09cb"
        },
        "date": 1766326129628,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 39,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 631,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 44,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 57,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 82,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 437,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": true,
          "id": "e596275acf37fceceb643a835e8b42563c42d919",
          "message": "Avoid warnings about hidden lifetimes",
          "timestamp": "2025-12-21T17:19:56+01:00",
          "tree_id": "17f7f4adcc29d7f1e154092ad59ceac613f84fc1",
          "url": "https://github.com/vorner/arc-swap/commit/e596275acf37fceceb643a835e8b42563c42d919"
        },
        "date": 1766334242483,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 39,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 568,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 43,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 53,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 84,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 357,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "57aa5224c19124ad2fa26eae70fa7778dd2224ac",
          "message": "Merge pull request #185 from SpriteOvO/pin\n\nImplement `RefCnt` for `Pin<Arc>` and `Pin<Rc>`",
          "timestamp": "2025-12-23T10:50:45+01:00",
          "tree_id": "ba9d0c06256c7d171bd124b6f628cd26c98f2023",
          "url": "https://github.com/vorner/arc-swap/commit/57aa5224c19124ad2fa26eae70fa7778dd2224ac"
        },
        "date": 1766483693262,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 39,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 522,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 46,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 67,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 83,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 446,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": true,
          "id": "2540d266a837143948a0541a05d200fa1087a7db",
          "message": "Version bump to 1.8.0",
          "timestamp": "2025-12-23T12:04:04+01:00",
          "tree_id": "942bcf346c7c86464a547797331fd695e466cf58",
          "url": "https://github.com/vorner/arc-swap/commit/2540d266a837143948a0541a05d200fa1087a7db"
        },
        "date": 1766488153534,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 39,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 553,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 71,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 88,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 414,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "22431daf6411cedfa3ebdf7fd8777dc579858b9a",
          "message": "Merge pull request #189 from atouchet/rdm\n\nUpdate Readme",
          "timestamp": "2025-12-24T09:31:22+01:00",
          "tree_id": "bffa9ddcf25e9cadadb5c91fdf1e4337671afd1e",
          "url": "https://github.com/vorner/arc-swap/commit/22431daf6411cedfa3ebdf7fd8777dc579858b9a"
        },
        "date": 1766565301434,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 39,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 540,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 50,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 76,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 89,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 562,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e94df5511ab2eb0b04959af2505ea1be51e67242",
          "message": "Merge pull request #195 from 0xfMel/master\n\nFix Debt::pay failure ordering",
          "timestamp": "2026-02-01T19:33:44+01:00",
          "tree_id": "366ea983ec84650acbc05819115cf39480e8d5ba",
          "url": "https://github.com/vorner/arc-swap/commit/e94df5511ab2eb0b04959af2505ea1be51e67242"
        },
        "date": 1769971072618,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 54,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 569,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 46,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 74,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 86,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 353,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": true,
          "id": "c222a22864dce497f1924eb788f6b05b760a9c10",
          "message": "Release 1.8.1",
          "timestamp": "2026-02-02T19:32:01+01:00",
          "tree_id": "bd15ec5fa35e5c5f3a724bfeaa559defa4eae60d",
          "url": "https://github.com/vorner/arc-swap/commit/c222a22864dce497f1924eb788f6b05b760a9c10"
        },
        "date": 1770057402925,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 116,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 48,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 838,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 44,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 68,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 97,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 983,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": true,
          "id": "19f0d661a27bb6312c6ba9e19e1453db19c30ab5",
          "message": "Version 1.8.2\n\nProper version gate of the Pin.",
          "timestamp": "2026-02-14T10:15:21+01:00",
          "tree_id": "35061c09cc2c99c182a56c516f130e06bee5da89",
          "url": "https://github.com/vorner/arc-swap/commit/19f0d661a27bb6312c6ba9e19e1453db19c30ab5"
        },
        "date": 1771060831593,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 52,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 9,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 500,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 39,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 73,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 84,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 284,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": true,
          "id": "873fbf2e724ac0a6ae814797b14a83bb68251673",
          "message": "Test file for the #198\n\nCommitting so it doesn't break again.",
          "timestamp": "2026-03-21T14:24:14+01:00",
          "tree_id": "9f93e90b16e6472b21ab70b883b223c659e9f6ab",
          "url": "https://github.com/vorner/arc-swap/commit/873fbf2e724ac0a6ae814797b14a83bb68251673"
        },
        "date": 1774099750391,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 54,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 594,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 47,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 71,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 79,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 414,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": true,
          "id": "f100e6c2ee762fc08ea5f6ad9ed990e6be723559",
          "message": "One more SeqCst",
          "timestamp": "2026-04-04T09:50:11+02:00",
          "tree_id": "4b6ac9c44db7e12d13240af0fb09189d1ce00b08",
          "url": "https://github.com/vorner/arc-swap/commit/f100e6c2ee762fc08ea5f6ad9ed990e6be723559"
        },
        "date": 1775289290150,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 52,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 496,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 49,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 69,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 79,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 221,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "95ea4255867c0b7d16b6ec6a3aee0a441c8d0026",
          "message": "Merge pull request #207 from christianschleifer/master\n\nFix CI compatibility with current tooling",
          "timestamp": "2026-06-13T07:37:10+02:00",
          "tree_id": "0b816f334d6ae03634ee393021f0490942b80461",
          "url": "https://github.com/vorner/arc-swap/commit/95ea4255867c0b7d16b6ec6a3aee0a441c8d0026"
        },
        "date": 1781329260542,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 46,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 384,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 29,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 47,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 55,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 918,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": true,
          "id": "147d6c0319d389a0aaa134a67abaa00106122f7d",
          "message": "Merge branch 'master' of github.com:vorner/arc-swap",
          "timestamp": "2026-06-28T19:43:15+02:00",
          "tree_id": "c80274cba979cce4d6bdf0a005832a504d968952",
          "url": "https://github.com/vorner/arc-swap/commit/147d6c0319d389a0aaa134a67abaa00106122f7d"
        },
        "date": 1782669291395,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 52,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 546,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 46,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 65,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 82,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 518,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "katopz@gmail.com",
            "name": "Todsaporn Banjerdkit",
            "username": "katopz"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "769fef5bde2492a4edb05a52caaf347c73d96fbd",
          "message": "Expose RwLock<()> as a public opt-in strategy (rwlock-strategy) (#211)\n\nAdd rwlock-strategy feature: RwLock<()> as an opt-in per-instance strategy\n\nExposes the existing RwLock<()> strategy (previously reachable only via\ninternal-test-strategies) behind a dedicated feature. Users who own their\nArcSwapAny instances can choose it explicitly:\n\n    ArcSwapAny<Arc<T>, RwLock<()>>\n\nDefaultStrategy is untouched, so enabling the feature anywhere in a\ndependency graph cannot change behaviour for other dependents (the\nobjection to the global-flip approach in #211). internal-test-strategies\nnow implies rwlock-strategy; experimental-thread-local stays incompatible.\n\nRefs #210, #211.\n\nCo-authored-by: katopz <katopz@maxion.game>\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-18T09:18:42+02:00",
          "tree_id": "902422cd828ce80788bfac12be0f0f1c156cecd4",
          "url": "https://github.com/vorner/arc-swap/commit/769fef5bde2492a4edb05a52caaf347c73d96fbd"
        },
        "date": 1792308170087,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 52,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 549,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 51,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 69,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 87,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 605,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "distinct": true,
          "id": "3fc4273930e3851a47b9b7f3aaca4f4896220052",
          "message": "Release 1.9.4",
          "timestamp": "2026-11-07T17:44:40+01:00",
          "tree_id": "9e58f1b4db0fc57297127af1fd5ee5b4edd37e02",
          "url": "https://github.com/vorner/arc-swap/commit/3fc4273930e3851a47b9b7f3aaca4f4896220052"
        },
        "date": 1794070320508,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 44,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 387,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 29,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 52,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 69,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 947,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "vorner@vorner.cz",
            "name": "Michal 'vorner' Vaner",
            "username": "vorner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fda7f80b752a78ba665be68e08326d1073a577f8",
          "message": "Merge pull request #217 from chise0713/patch-1\n\nFix typo in `std::sync::Weak`",
          "timestamp": "2026-12-27T09:42:00+01:00",
          "tree_id": "2453ab9215d813f68a632ae74f0a3f42e195fadf",
          "url": "https://github.com/vorner/arc-swap/commit/fda7f80b752a78ba665be68e08326d1073a577f8"
        },
        "date": 1798361168508,
        "tool": "cargo",
        "benches": [
          {
            "name": "uncontended/load",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/store",
            "value": 32,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "uncontended/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_full",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/load_many",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/store",
            "value": 272,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_loads/cache",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load",
            "value": 59,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_full",
            "value": 121,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/load_many",
            "value": 104,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/store",
            "value": 239,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "concurrent_store/cache",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "utilities/access-map",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      }
    ]
  }
}