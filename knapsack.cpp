#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> wt = {3,4,2,5};
    vector<int> val = {60,100,50,120};
    int W = 10;
    int n = wt.size();

    vector<vector<int>> dp(n+1, vector<int>(W+1, 0));

    for(int i=1;i<=n;i++) {
        for(int w=0;w<=W;w++) {
            if(wt[i-1] <= w)
                dp[i][w] = max(val[i-1] + dp[i-1][w-wt[i-1]], dp[i-1][w]);
            else
                dp[i][w] = dp[i-1][w];
        }
    }

    cout << "Maximum Value: " << dp[n][W] << endl;
    return 0;
}
