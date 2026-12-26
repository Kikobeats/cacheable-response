'use strict'

const { isModuleNamespaceObject } = require('util').types
const test = require('ava')

const { dependencies, engines } = require('../package.json')

const FIRST_NODE_22_WITH_REQUIRE_ESM = '>= 22.12'

const isEsmOnly = name => isModuleNamespaceObject(require(name))

test('engines.node starts where require() can load ESM dependencies', t => {
  t.deepEqual(Object.keys(dependencies).filter(isEsmOnly), ['etag'])
  t.is(engines.node, FIRST_NODE_22_WITH_REQUIRE_ESM)
})
