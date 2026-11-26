var express = require('express');
var router = express.Router();
// このPCのNode.jsはSRVレコードのDNS解決に失敗するため、パブリックDNSを明示指定
const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
// 接続情報を設定
const { MongoClient } = require("mongodb");
// ↓サーバ上で実際の接続情報に書き換えること(GitHubには平文で上げない)
const uri = "mongodb+srv://<username>:<password>@<cluster-url>/?retryWrites=true&w=majority";
const client = new MongoClient(uri);

router.get('/', async (req, res) => {
  // データベース、コレクションを指定
  const database = client.db('notes');
  const notes = database.collection('notes');

  // idが1のドキュメントを取得
  const query = { id: 1 };
  const note = await notes.findOne(query);
  res.json(note);
})

module.exports = router;
