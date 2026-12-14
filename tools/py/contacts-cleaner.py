import contacts

# ==========================================
# BOARDWALK CONTACT CLEANER
# iPhone / Pythonista 3
# ==========================================

def main():

    print("\nBOARDWALK CONTACT CLEANER")
    print("=========================\n")

    people = contacts.get_all_people()

    if not contacts.is_authorized():
        print("Contacts access is required.")
        return

    people = sorted(
        people,
        key=lambda p: (p.full_name or "").lower()
    )

    if not people:
        print("No contacts found.")
        return

    print(f"Total contacts: {len(people)}\n")

    # DISPLAY CONTACTS

    for index, person in enumerate(people, 1):

        name = person.full_name or "Unnamed Contact"

        print(f"{index}. {name}")

    print("\n=========================")

    print("Enter contact numbers separated by commas.")
    print("Example: 2,5,8,12")

    selection = input("\nContacts to delete: ").strip()

    if not selection:
        print("Nothing selected.")
        return

    # VALIDATE SELECTION

    try:

        numbers = sorted(set(
            int(number.strip())
            for number in selection.split(",")
        ))

    except ValueError:

        print("Invalid selection.")
        return

    if any(
        number < 1 or number > len(people)
        for number in numbers
    ):

        print("One or more numbers are invalid.")
        return

    selected = [
        people[number - 1]
        for number in numbers
    ]

    # REVIEW SELECTION

    print("\nCONTACTS SELECTED FOR DELETION")
    print("==============================")

    for person in selected:

        print(
            person.full_name or "Unnamed Contact"
        )

    print("\nTotal selected:", len(selected))

    # REQUIRE EXPLICIT CONFIRMATION

    confirmation = input(
        "\nType DELETE to permanently remove these contacts: "
    )

    if confirmation != "DELETE":

        print("\nDeletion cancelled.")
        return

    # DELETE SELECTED CONTACTS

    try:

        for person in selected:

            contacts.remove_person(person)

        contacts.save()

        print("\nDeletion completed.")
        print(f"Contacts removed: {len(selected)}")

    except Exception as error:

        contacts.revert()

        print("\nDeletion failed:")
        print(error)


if __name__ == "__main__":
    main()
