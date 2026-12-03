import math

vals = input()[6:].split(sep=" – ")
vals[3] = vals[3][:vals[3].find("(")]
x1, y1, x2, y2 = map(int, vals)

print("diff: ", x1-x2, y1-y2)
print("squares: ", (x1-x2)**2, (y1-y2)**2)
print("discriminant: ", (x1-x2)**2 + (y1-y2)**2)
print("FINAL: ", math.sqrt((x1-x2)**2 + (y1-y2)**2))
