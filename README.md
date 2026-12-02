# Gradients
Generating gradients by letting user choose color and positions.

## Distance
There are 4 distance algorithms that I have implemented. 
 This is the strength multiplier applied to the pixel's color components(rgb).

## Overlapping Sources
There was a couple of pitfalls in this area of the project. First I had done it without customized strength because that just worked (😭). The method was take the distance from each source to each point. Now, since closer should be stronger influence, we rotate around the avg distance. Then, when I did it for phantom, I decided I wanted max customizability, so I wanted to add strength. I first said just add together the values, but that didn't do a gradient, it just did white. Then I realized I needed to actually use strength (💀) so I multiplied by strength. However, that still didn't work. So then I tried doing the total strength of all sources at a pixel, and multiply source i's color by it's share of that pixel's strength, but that's not really gradient and it looked really wierd. Now, what I'm kinda desperate so I'm gonna try adding a new canvas for every source, and use rgba values.

### Euclidean
Standard mathematical distance, the diagonal distance between 2 points. sqrt(a^2+b^2)
### Manhattan
More seen in programming and named after taxis in urban areas. The minimum distance if you can only move parallel to axes. abs(x-x1)+abs(y-y1)
### Chebyshev
Think of as the movement of a rook in chess. Your goal is to move minimum distance such that you are attacking the target square. min(x-x1, y-y1)
### Average Axis
I don't know how to relate this to real life, but it's just the average distance per axis. abs(x-x1)+abs(y-y1)/2
## Future additions
### More distance methods(chess themed)