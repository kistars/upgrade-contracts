// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "./SwapV1.sol";

contract SwapV2 is SwapV1 {
    function version() public pure returns (string memory) {
        return "2.0.0";
    }
}
