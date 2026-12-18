const test = require('node:test');
const assert = require('node:assert');
const db = require('../db/database');
const diningGroupController = require('../controllers/diningGroupController');

test('Dining Group System - Create Room, Join Member, Vote Dish and Calculate Split Bill', () => {
  // 1. Create Group Room
  const reqCreate = {
    body: {
      title: 'Test Tribe Feast',
      creatorName: 'Alice Host',
      creatorId: 'user_alice_123',
      totalAmount: 1200
    }
  };

  let createStatus = null;
  let createBody = null;

  const resCreate = {
    status(code) {
      createStatus = code;
      return this;
    },
    json(data) {
      createBody = data;
      return this;
    }
  };

  diningGroupController.createGroup(reqCreate, resCreate);
  assert.strictEqual(createStatus, 201);
  assert.strictEqual(createBody.success, true);
  const groupCode = createBody.data.group_code;
  assert.ok(groupCode.startsWith('TRIBE'));

  // 2. Join Member
  const reqJoin = {
    params: { code: groupCode },
    body: {
      userName: 'Bob Guest',
      userId: 'user_bob_456'
    }
  };

  let joinBody = null;
  const resJoin = {
    json(data) {
      joinBody = data;
      return this;
    }
  };

  diningGroupController.joinGroup(reqJoin, resJoin);
  assert.strictEqual(joinBody.success, true);

  // 3. Vote for Dish
  const food = db.get('SELECT id, name FROM food_items LIMIT 1');
  const reqVote = {
    params: { code: groupCode },
    body: {
      foodId: food.id,
      foodName: food.name,
      userId: 'user_bob_456',
      userName: 'Bob Guest'
    }
  };

  let voteBody = null;
  const resVote = {
    json(data) {
      voteBody = data;
      return this;
    }
  };

  diningGroupController.voteDish(reqVote, resVote);
  assert.strictEqual(voteBody.success, true);
  assert.ok(voteBody.votes[food.id]);

  // 4. Calculate Equal Split Bill (1200 / 2 members = 600 each)
  const reqSplit = {
    params: { code: groupCode },
    body: {
      splitMode: 'equal',
      totalBillAmount: 1200
    }
  };

  let splitBody = null;
  const resSplit = {
    json(data) {
      splitBody = data;
      return this;
    }
  };

  diningGroupController.calculateSplitBill(reqSplit, resSplit);
  assert.strictEqual(splitBody.success, true);
  assert.strictEqual(splitBody.members.length, 2);
  assert.strictEqual(splitBody.members[0].shareAmount, 600);
  assert.strictEqual(splitBody.members[1].shareAmount, 600);
});
