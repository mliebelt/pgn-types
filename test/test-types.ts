import { suite } from "uvu"
import * as assert from "uvu/assert"
import { PgnMove, SevenRoosterTagKeys, SevenRoosterTags, SevenTagRoster, SevenTagRosterKeys, Tags } from "../src"

const sevenTagRosterValues = function(tags:Tags):string[] {
    // const isSevenRoosterTag(tag: string): tag is SevenRoosterTags {
    //     return true
    // }
    let key: keyof typeof tags
    let res: string[] = []
    for (key in tags) {
        // if (key instanceof SevenRoo
        // console.log("Key: " + key + " Value: " + tags[key])
    }
    return []
}

const tagTypes = suite("When using tag types from the library")
tagTypes("should allow empty tags", function () {
    let result = sevenTagRosterValues(<Tags>{ Event: ''})
    assert.equal(result, [])
})
tagTypes("should still export the old names of the types (up to 1.0.4)", function () {
    const key: SevenRoosterTagKeys = "Event" as SevenTagRosterKeys
    const oldTags: SevenRoosterTags = { Event: "e", Site: "s", Round: "1", White: "w", Black: "b", Result: "*" }
    const newTags: SevenTagRoster = oldTags
    assert.is(newTags[key], "e")
})
tagTypes.run()

const moveType = suite("When using the type of a move")
// pgn-parser sets drawOffer only if there is a draw offer. The check is done by the compiler.
const move: PgnMove = { moveNumber: 1, notation: { col: "e", row: "4", promotion: null, notation: "e4" },
    variations: [], nag: [], commentDiag: {}, turn: "w" }
moveType("should allow a move without a draw offer", function () {
    assert.is(move.drawOffer, undefined)
})
moveType("should allow a move with a draw offer", function () {
    const withOffer: PgnMove = { ...move, drawOffer: true }
    assert.is(withOffer.drawOffer, true)
})
moveType.run()
