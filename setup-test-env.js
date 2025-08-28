/* eslint-disable no-undef */
import '@testing-library/jest-dom';
import '@testing-library/jest-dom/extend-expect';
import 'jest';

window.matchMedia =
    window.matchMedia ||
    function () {
        return {
            matches: false,
            addListener: function () {},
            removeListener: function () {},
        };
    };
