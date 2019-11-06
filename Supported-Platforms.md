CV2R has been tested and run on a number of platforms. The following platforms have full support and are expected to work without issue (excluding, of course, known issues in the [Issues section](https://github.com/BloodSweatAndCode/cv2r/issues)).

* NES console
* [NT Mini](https://www.analogue.co/nt-mini/)
* [fceux](http://www.fceux.com/web/home.html)
* [mesen](https://www.mesen.ca/)

## platforms with known issues

* [bizhawk](https://github.com/BloodSweatAndCode/cv2r/issues/108)
  * There is [bizhawk bug](https://github.com/BloodSweatAndCode/cv2r/issues/108) that causes a crash on the "game start" screen after a few seconds when using the `QuickNes` core. If you press start before the crash, gameplay will continue normally. You can avoid the crash entirely by using the `NesHawk` core, but your seed icons will still be glitched.