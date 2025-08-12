// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol";
import "@openzeppelin/contracts-upgradeable/access/OwnableUpgradeable.sol";

contract SwapV1 is Initializable, OwnableUpgradeable {
    address public token;

    function initialize(address _owner, address _token) public initializer {
        __Ownable_init(_owner);
        token = _token;
    }

    function setToken(address _token) public onlyOwner {
        token = _token;
    }
}
