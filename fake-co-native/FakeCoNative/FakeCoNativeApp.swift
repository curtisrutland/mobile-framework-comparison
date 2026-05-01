import SwiftUI

@main
struct FakeCoNativeApp: App {
    var body: some Scene {
        WindowGroup {
            RootTabView()
        }
    }
}

struct RootTabView: View {
    var body: some View {
        TabView {
            NavigationStack {
                DirectoryView()
                    .navigationDestination(for: Person.self) { person in
                        ProfileView(person: person)
                    }
            }
            .tabItem { Label("People", systemImage: "person.2") }

            NavigationStack {
                OrgView()
                    .navigationDestination(for: Person.self) { person in
                        ProfileView(person: person)
                    }
            }
            .tabItem { Label("Org", systemImage: "briefcase") }

            YouView()
                .tabItem { Label("You", systemImage: "person") }
        }
        .tint(.fcIndigo)
    }
}
