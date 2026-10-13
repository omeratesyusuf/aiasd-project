"""
week01/hello.py — prove you can write Python, not just run it.

Requirements for this file (see the Week 1 assignment):
  * read a name with input()
  * use an f-string
  * use a list
  * use a for-loop

Ten lines is plenty. Replace the TODOs with your own code.

Run with:
    python week01/hello.py
"""

import sys


def main() -> None:
    print("Python " + sys.version.split()[0])

    
# SportSync - Week 1 Python Practice

sports = ["Koşu", "Yüzme", "Futbol", "Basketbol", "Triatlon"]

name = input("Adınız nedir? ")

print(f"Merhaba {name}! SportSync'e hoş geldiniz.")

print("Spor branşları:")

for sport in sports:
    print(f"- {sport}")



if __name__ == "__main__":
    main()
