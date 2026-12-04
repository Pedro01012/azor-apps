#!/bin/bash
cd /tmp/claude-0/-home-user-azor-apps/e7bcfb17-7547-53c2-884c-d801e712bfa8/scratchpad/anim
(./rfilm.sh h1.html h1 2 && ./finish.sh h1) & (./rfilm.sh h2.html h2 2 && ./finish.sh h2) & wait
(./rfilm.sh h3.html h3 2 && ./finish.sh h3) & (DUR=28.69 ./rfilm.sh h4.html h4 2 && ./finish_vo.sh h4 vo/h4.wav) & wait
