---
layout: beyond-scene
title: Music
permalink: /beyond/music/
description: A listening room for progressive rock and jazz fusion.
nav_parent: /beyond/         # highlights "Beyond Research" in the navigation

# ---- Scene settings, read by _layouts/beyond-scene.html and _includes/beyond/ ----
scene: music                 # colors and cover shape: [data-scene='music'] in _sass/_beyond.scss
scene_order: 1               # position on /beyond/
headline: In a different<br>time signature.
lead: Outside research, I love progressive rock and jazz fusion.
summary: Long forms, unexpected turns, and room to improvise. A small corner of my website for the music I love.
jumps:
  label: Explore the music
  links:
    - kicker: Side A
      title: Progressive rock
      target: progressive-rock
    - kicker: Side B
      title: Jazz fusion
      target: jazz-fusion
art:
  src: /assets/img/beyond/listening-room.svg
  alt: An illustrated record sleeve with flowing teal and ochre lines, beside a vinyl record
  caption: Two sides. Many directions.
  width: 560
  height: 560
divider:
  text: Notes from the listening room
  mark: 33⅓ RPM
closing:
  text: Always happy to talk music.
  link: Send me something to listen to
  url: mailto:wang7690@purdue.edu?subject=Music%20recommendation

# Items come from _data/beyond/music.yml.
covers:
  path: /assets/img/beyond/albums/
  width: 600
  height: 600
labels:
  by: artist                 # what `by` means here
  unit: albums
  notes: Liner notes         # the panel an item opens
  pick: Start with           # before an item's `pick`
  play: Listen here          # the in-page player button
  more: Official album page  # default text for an item's extra link
---

<section class="scene-section" id="progressive-rock" aria-labelledby="prog-heading">
  <div class="scene-section-label"><span>A</span><p>Composition<br>& exploration</p></div>
  <div class="scene-section-content">
    <p class="scene-eyebrow">Side A</p>
    <h2 id="prog-heading">Progressive rock</h2>
    <p class="scene-section-intro">Music with somewhere to go.</p>
    <p class="scene-section-description">Extended compositions, shifting rhythms, and themes that return in a different light. Here are a few of my favorite records, from Yes and Pink Floyd to King Crimson, Camel, and Genesis.</p>
  </div>
  {% include beyond/collection.html items=site.data.beyond.music.progressive_rock heading="On my record shelf" filter="by" credit="Album artwork © respective rights holders. Album links lead to Apple Music or the artist’s official site." %}
</section>

<section class="scene-section is-alt" id="jazz-fusion" aria-labelledby="fusion-heading">
  <div class="scene-section-label"><span>B</span><p>Improvisation<br>& conversation</p></div>
  <div class="scene-section-content">
    <p class="scene-eyebrow">Side B</p>
    <h2 id="fusion-heading">Jazz fusion</h2>
    <p class="scene-section-intro">A conversation in motion.</p>
    <p class="scene-section-description">Electric textures, rhythmic interplay, and the freedom of improvisation. The interest is in the exchange: how one musical idea makes room for the next.</p>
    {% include beyond/feature.html item=site.data.beyond.music.jazz_fusion.first eyebrow="A favorite on this side" link="Listen on Apple Music" %}
  </div>
</section>
