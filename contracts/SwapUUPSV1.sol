// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/proxy/utils/UUPSUpgradeable.sol";
import "@openzeppelin/contracts-upgradeable/access/OwnableUpgradeable.sol";

contract SwapUUPSV1 is UUPSUpgradeable, OwnableUpgradeable {
    address public token;

    function initialize(address _owner, address _token) public initializer {
        __Ownable_init(_owner);
        token = _token;
    }

    function version() public pure returns (string memory) {
        return "1.0.0";
    }

    function _authorizeUpgrade(address newImplementation) internal override onlyOwner {}
}
