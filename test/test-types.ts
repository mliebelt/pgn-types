import {describe} from "mocha";

const should = require('chai').should()
import {PgnMove, SevenTagRoster, Tags} from "../src"
import {expect} from "chai";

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

describe("When using tag types from the library", function (){
    it("should allow empty tags", function () {
        let result = sevenTagRosterValues(<Tags>{ Event: ''})
        should.exist(result)
        expect(result).to.eql([])
    })
})

describe("When using the type of a move", function (){
    // pgn-parser sets drawOffer only if there is a draw offer. The check is done by the compiler.
    const move: PgnMove = { moveNumber: 1, notation: { col: "e", row: "4", promotion: null, notation: "e4" },
        variations: [], nag: [], commentDiag: {}, turn: "w" }
    it("should allow a move without a draw offer", function () {
        expect(move.drawOffer).to.eql(undefined)
    })
    it("should allow a move with a draw offer", function () {
        const withOffer: PgnMove = { ...move, drawOffer: true }
        expect(withOffer.drawOffer).to.eql(true)
    })
})
