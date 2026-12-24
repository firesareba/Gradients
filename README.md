# Gradients
Generating gradients by letting user choose color and positions.

## Distance
I thought it would be cool to add chess pieces as distance methods. Imagine the entire canvas is 1 massive chess board. Whenver we calculate distance between 2 points, we can consider it as 1 square where the chess piece is, and the other square, where lets say the enemy king is, so you want to reach it. Distance is calculated as the minimum number of squares the given chess piece would have to occupy on the optimal path to the target pixel. Therefore, if we consider a rook just moving from a1 to a8, the distance is 7(because it conquered 7 new cells on the way).
The strength multiplier is defined as the distance as a percentage of total range (refer to sources section).
This is the strength multiplier applied to the pixel's color components.

## Overlapping Sources
There was a couple of pitfalls in this area of the project. First I had done it without customized strength because that just worked (😭). The method was take the distance from each source to each point. Now, since closer should be stronger influence, we rotate around the avg distance. Then, when I did it for phantom, I decided I wanted max customizability, so I wanted to add strength. I first said just add together the values, but that didn't do a gradient, it just did white. Then I realized I needed to actually use strength (💀) so I multiplied by strength. However, that still didn't work. So then I tried doing the total strength of all sources at a pixel, and multiply source i's color by it's share of that pixel's strength, but that's not really gradient and it looked really wierd. Now, what I'm kinda desperate so I'm gonna try adding a new canvas for every source, and use rgba values.

### Euclidean
Standard mathematical distance, the diagonal distance between 2 points. This has NO CHESS EQUIVALENT. sqrt(a^2+b^2)
### Rook
Just like manhattan distance, seen in programming and named after taxis in urban areas. The minimum distance if you can only move parallel to axes, exactly how a Rook moves. abs(x-x1)+abs(y-y1)
### Bishop
You use at most 2 diagonal moves to get to the target square. It needs to be the same colored square as the target, so that gives it the texture. Otherwise the math simplifies to same as the queen.
### Queen
The best method for a queen is to cover the smaller axis using a bishop (since uses 1/2 the distance, but you don't want to overshoot) and then use a rook for the remaining axis. The math simplifies to min(x-x1, y-y1) (chebyshev distance).
## Future additions
I'm planning to add many features(which you might have seen in the comments 😜). I want to add a Knight method, obviously, but also a pawn method. I will have to figure out how the pawn promotes, like where we define it as the end of the board and also which direction it travels in. Pawns can promote to any piece, but optimal is always either a Knight or a Queen. I also want to make it applicable to an image, so you could theme your Pfp or smth. Maybe add bishop type texture to all methods? I should add a marker for where the person clicked, and then add new source section instead of modal.

## Images
Add the functionality of allowing users to apply a gradient to an image before exporting it. This could be useful if your trying to style your Pfp or smth. Actually now that i think about it the code's kinda broken because you have to create gradient before you upload image or it doesn't work, but nobody really reads the readme anyway right?